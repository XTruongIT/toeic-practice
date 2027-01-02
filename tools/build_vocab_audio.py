#!/usr/bin/env python3
"""
Build 100% dictionary-grade audio + Cambridge-style US/UK IPA for all 1,370 ETS 2027 vocabulary words.
- Source 1 (Human recordings): Free Dictionary API (Wiktionary / Wikimedia Commons, CC-BY-SA)
  * Downloads US human MP3 to data/vocab_audio/us/<slug>.mp3
  * Downloads UK human MP3 (when available) to data/vocab_audio/uk/<slug>.mp3
- Source 2 (Neural en-US fallback): Microsoft Edge Neural TTS (en-US-AriaNeural)
  * Used whenever Wiktionary has no human US recording (including multi-word phrases and
    UK-only entries, per spec: default is ALWAYS US, never silently fall back to UK!).
  * Marked usSource: "neural" in data/ets2027-audio.js so it can be replaced later.
- Also generates Cambridge-style normalized IPA (no ɫ, ɹ, ɝ).
- Resumable via tools/.vocab_audio_cache.json.
"""
import asyncio
import hashlib
import json
import os
import re
import sys
import urllib.parse
import aiohttp
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOCAB_JS = os.path.join(ROOT, "data", "ets2027-vocab.js")
IPA_JS = os.path.join(ROOT, "data", "ets2027-ipa.js")
RICH_JS = os.path.join(ROOT, "data", "ets2027-vocab-rich.js")
OUT_AUDIO_JS = os.path.join(ROOT, "data", "ets2027-audio.js")
US_DIR = os.path.join(ROOT, "data", "vocab_audio", "us")
UK_DIR = os.path.join(ROOT, "data", "vocab_audio", "uk")
CACHE_PATH = os.path.join(ROOT, "tools", ".vocab_audio_cache.json")
REPORT_PATH = os.path.join(ROOT, "tools", "vocab_audio_report.json")

NEURAL_US_VOICE = "en-US-AriaNeural"

# Curated Cambridge-style US/UK IPA & ETS-context POS overrides for key multi-stress / tricky TOEIC words
CAMBRIDGE_OVERRIDES = {
    "contract": {"ipaUs": "/ˈkɑːn.trækt/", "ipaUk": "/ˈkɒn.trækt/", "pos": "n", "ttsText": "a contract"},
    "entrance": {"ipaUs": "/ˈen.trəns/", "ipaUk": "/ˈen.trəns/", "pos": "n"},
    "equipment": {"ipaUs": "/ɪˈkwɪp.mənt/", "ipaUk": "/ɪˈkwɪp.mənt/", "pos": "n"},
    "lounge": {"ipaUs": "/laʊndʒ/", "ipaUk": "/laʊndʒ/", "pos": "v/n"},
    "documents": {"ipaUs": "/ˈdɑːk.jə.mənts/", "ipaUk": "/ˈdɒk.jʊ.mənts/", "pos": "n"},
    "supplies": {"ipaUs": "/səˈplaɪz/", "ipaUk": "/səˈplaɪz/", "pos": "n"},
    "furniture": {"ipaUs": "/ˈfɜːr.nɪ.tʃər/", "ipaUk": "/ˈfɜː.nɪ.tʃə/", "pos": "n"},
    "laboratory": {"ipaUs": "/ˈlæb.rə.tɔːr.i/", "ipaUk": "/ləˈbɒr.ə.tər.i/", "pos": "n"},
    "record": {"ipaUs": "/ˈrek.ərd/", "ipaUk": "/ˈrek.ɔːd/", "pos": "n"},
    "present": {"ipaUs": "/prɪˈzent/", "ipaUk": "/prɪˈzent/", "pos": "v"},
    "permit": {"ipaUs": "/ˈpɜːr.mɪt/", "ipaUk": "/ˈpɜː.mɪt/", "pos": "n"},
    "project": {"ipaUs": "/ˈprɑː.dʒekt/", "ipaUk": "/ˈprɒdʒ.ekt/", "pos": "n"},
    "refund": {"ipaUs": "/ˈriː.fʌnd/", "ipaUk": "/ˈriː.fʌnd/", "pos": "n"},
    "survey": {"ipaUs": "/ˈsɜːr.veɪ/", "ipaUk": "/ˈsɜː.veɪ/", "pos": "n"},
    "discount": {"ipaUs": "/ˈdɪs.kaʊnt/", "ipaUk": "/ˈdɪs.kaʊnt/", "pos": "n"},
    "progress": {"ipaUs": "/ˈprɑː.ɡres/", "ipaUk": "/ˈprəʊ.ɡres/", "pos": "n"},
    "address": {"ipaUs": "/əˈdres/", "ipaUk": "/əˈdres/", "pos": "v/n"},
    "conduct": {"ipaUs": "/kənˈdʌkt/", "ipaUk": "/kənˈdʌkt/", "pos": "v"},
    "minutes": {"ipaUs": "/ˈmɪn.ɪts/", "ipaUk": "/ˈmɪn.ɪts/", "pos": "n"},
}


def normalize_ipa(ipa):
    if not ipa:
        return ""
    s = str(ipa).strip()
    if not s:
        return ""
    # Convert non-standard symbols to learner-friendly Cambridge-style IPA
    s = (s.replace("ɫ", "l")
          .replace("ɹ", "r")
          .replace("ɝ", "ɜːr")
          .replace("ɚ", "ər")
          .replace("ɡ", "g")
          .replace("ːː", "ː"))
    if not s.startswith("/"):
        s = "/" + s.strip("[]/") + "/"
    return s


def slugify(word):
    base = re.sub(r"[^a-z0-9]+", "_", word.lower()).strip("_")
    if not base:
        base = "w"
    if len(base) > 48:
        base = base[:40] + "_" + hashlib.md5(word.encode("utf-8")).hexdigest()[:6]
    return base


def load_js_json(path):
    raw = open(path, encoding="utf-8").read()
    idx = raw.index("{")
    return json.loads(raw[idx:].rstrip().rstrip(";"))


def load_words():
    data = load_js_json(VOCAB_JS)
    seen = set()
    words = []
    for t in data.get("tests", []):
        for w in t.get("words", []):
            en = w[0] if isinstance(w, list) else w.get("en", "")
            vi = w[1] if isinstance(w, list) else w.get("vi", "")
            en = str(en).strip()
            k = en.lower()
            if not k or k in seen:
                continue
            seen.add(k)
            words.append({"key": k, "en": en, "vi": str(vi).strip()})
    return words


async def fetch_dict_entry(session, sem, word):
    # Only query single words without spaces/placeholders
    if " " in word or "/" in word:
        return None
    url = "https://api.dictionaryapi.dev/api/v2/entries/en/" + urllib.parse.quote(word.lower())
    async with sem:
        for attempt in range(2):
            try:
                async with session.get(url, timeout=aiohttp.ClientTimeout(total=10)) as resp:
                    if resp.status == 200:
                        return await resp.json()
                    if resp.status == 404:
                        return None
                    if resp.status == 429:
                        await asyncio.sleep(1.5 * (attempt + 1))
                        continue
                    return None
            except Exception:
                await asyncio.sleep(0.5)
    return None


def extract_phonetics(entries):
    us_url = None
    uk_url = None
    ipa_us = ""
    ipa_uk = ""
    any_ipa = ""
    if not isinstance(entries, list):
        return us_url, uk_url, ipa_us, ipa_uk
    for ent in entries:
        if not any_ipa and ent.get("phonetic"):
            any_ipa = ent.get("phonetic")
        for ph in ent.get("phonetics", []) or []:
            txt = (ph.get("text") or "").strip()
            aud = (ph.get("audio") or "").strip()
            if txt and not any_ipa:
                any_ipa = txt
            low = aud.lower()
            if aud:
                if ("-us." in low or "_us." in low or "en-us" in low) and not us_url:
                    us_url = aud
                    if txt and not ipa_us:
                        ipa_us = txt
                elif ("-uk." in low or "_uk." in low or "en-gb" in low or "-gb." in low) and not uk_url:
                    uk_url = aud
                    if txt and not ipa_uk:
                        ipa_uk = txt
    if not ipa_us:
        ipa_us = any_ipa
    return us_url, uk_url, normalize_ipa(ipa_us), normalize_ipa(ipa_uk)


async def download_file(session, sem, url, dest):
    if os.path.exists(dest) and os.path.getsize(dest) > 500:
        return True
    async with sem:
        for _ in range(2):
            try:
                async with session.get(url, timeout=aiohttp.ClientTimeout(total=15)) as resp:
                    if resp.status == 200:
                        data = await resp.read()
                        if len(data) > 500:
                            with open(dest, "wb") as f:
                                f.write(data)
                            return True
            except Exception:
                await asyncio.sleep(0.4)
    return False


async def synth_neural_us(sem, text, dest):
    if os.path.exists(dest) and os.path.getsize(dest) > 500:
        return True
    # Clean placeholder letters like "direct A to B" -> "direct A to B"
    speak_text = text.replace("/", " or ")
    async with sem:
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(speak_text, NEURAL_US_VOICE, rate="-4%")
                await comm.save(dest)
                if os.path.exists(dest) and os.path.getsize(dest) > 500:
                    return True
            except Exception:
                await asyncio.sleep(0.8 * (attempt + 1))
    return False


async def main():
    os.makedirs(US_DIR, exist_ok=True)
    os.makedirs(UK_DIR, exist_ok=True)

    words = load_words()
    ipa_fallback = load_js_json(IPA_JS) if os.path.exists(IPA_JS) else {}
    rich_map = load_js_json(RICH_JS) if os.path.exists(RICH_JS) else {}

    cache = {}
    if os.path.exists(CACHE_PATH):
        try:
            cache = json.load(open(CACHE_PATH, encoding="utf-8"))
        except Exception:
            cache = {}

    print(f"Loaded {len(words)} unique ETS 2027 words. Cached: {len(cache)}")

    # Ensure unique slugs
    used_slugs = {}
    for w in words:
        sl = slugify(w["en"])
        if sl in used_slugs and used_slugs[sl] != w["key"]:
            sl = sl + "_" + hashlib.md5(w["key"].encode("utf-8")).hexdigest()[:4]
        used_slugs[sl] = w["key"]
        w["slug"] = sl

    # Step 1: Query Free Dictionary API for single words not yet cached
    dict_sem = asyncio.Semaphore(10)
    dl_sem = asyncio.Semaphore(12)
    tts_sem = asyncio.Semaphore(8)

    connector = aiohttp.TCPConnector(limit=24)
    headers = {"User-Agent": "TOEIC-Practice-AudioBuilder/1.0"}
    async with aiohttp.ClientSession(connector=connector, headers=headers) as session:
        to_query = [w for w in words if w["key"] not in cache]
        print(f"Querying Free Dictionary API for {len(to_query)} words...")

        async def query_one(w):
            entries = await fetch_dict_entry(session, dict_sem, w["en"])
            us_url, uk_url, ipa_us, ipa_uk = extract_phonetics(entries)
            cache[w["key"]] = {
                "us_url": us_url,
                "uk_url": uk_url,
                "ipa_us": ipa_us,
                "ipa_uk": ipa_uk,
            }

        batch_size = 100
        for i in range(0, len(to_query), batch_size):
            batch = to_query[i:i + batch_size]
            await asyncio.gather(*(query_one(w) for w in batch))
            with open(CACHE_PATH, "w", encoding="utf-8") as f:
                json.dump(cache, f, ensure_ascii=False)
            print(f"  Queried {min(i + batch_size, len(to_query))}/{len(to_query)}...")

        # Step 2: Download human US & UK MP3s where available
        print("Downloading Wiktionary human MP3 recordings...")
        dl_tasks = []
        us_human_keys = set()
        uk_human_keys = set()

        async def dl_us(w, url):
            dest = os.path.join(US_DIR, w["slug"] + ".mp3")
            ok = await download_file(session, dl_sem, url, dest)
            if ok:
                us_human_keys.add(w["key"])

        async def dl_uk(w, url):
            dest = os.path.join(UK_DIR, w["slug"] + ".mp3")
            ok = await download_file(session, dl_sem, url, dest)
            if ok:
                uk_human_keys.add(w["key"])

        for w in words:
            c = cache.get(w["key"], {})
            if c.get("us_url"):
                dl_tasks.append(dl_us(w, c["us_url"]))
            if c.get("uk_url"):
                dl_tasks.append(dl_uk(w, c["uk_url"]))

        if dl_tasks:
            await asyncio.gather(*dl_tasks)
        print(f"Downloaded human US: {len(us_human_keys)}, human UK: {len(uk_human_keys)}")

    # Step 3: Synthesize Neural en-US MP3 for every word without a human US MP3
    need_neural = [w for w in words if w["key"] not in us_human_keys]
    print(f"Generating Neural en-US ({NEURAL_US_VOICE}) MP3 for {len(need_neural)} words...")
    neural_ok = set()

    async def gen_one(w):
        dest = os.path.join(US_DIR, w["slug"] + ".mp3")
        ok = await synth_neural_us(tts_sem, w["en"], dest)
        if ok:
            neural_ok.add(w["key"])

    for i in range(0, len(need_neural), 60):
        batch = need_neural[i:i + 60]
        await asyncio.gather(*(gen_one(w) for w in batch))
        print(f"  Synthesized {min(i + 60, len(need_neural))}/{len(need_neural)}...")

    # Step 4: Write data/ets2027-audio.js and report
    audio_map = {}
    missing = []
    for w in words:
        k = w["key"]
        sl = w["slug"]
        c = cache.get(k, {})
        ov = CAMBRIDGE_OVERRIDES.get(k, {})
        us_file = os.path.join(US_DIR, sl + ".mp3")
        uk_file = os.path.join(UK_DIR, sl + ".mp3")

        has_us = os.path.exists(us_file) and os.path.getsize(us_file) > 500
        has_uk = os.path.exists(uk_file) and os.path.getsize(uk_file) > 500
        if not has_us:
            missing.append(w["en"])

        ipa_us = ov.get("ipaUs") or c.get("ipa_us") or normalize_ipa(ipa_fallback.get(k, ""))
        ipa_uk = ov.get("ipaUk") or c.get("ipa_uk") or ""
        pos = ov.get("pos") or (rich_map.get(k, {}) or {}).get("pos", "")

        entry = {
            "us": f"data/vocab_audio/us/{sl}.mp3" if has_us else "",
            "usSource": "wiktionary" if k in us_human_keys else ("neural" if has_us else ""),
            "ipaUs": ipa_us,
        }
        if has_uk:
            entry["uk"] = f"data/vocab_audio/uk/{sl}.mp3"
            entry["ukSource"] = "wiktionary"
        if ipa_uk:
            entry["ipaUk"] = ipa_uk
        if pos:
            entry["pos"] = pos
        audio_map[k] = entry

    with open(OUT_AUDIO_JS, "w", encoding="utf-8") as f:
        f.write("// Dictionary-grade US/UK Audio & Cambridge-style IPA for ETS 2027 Vocabulary\n")
        f.write("// Human recordings: Wiktionary / Wikimedia Commons via Free Dictionary API (CC-BY-SA)\n")
        f.write(f"// Neural en-US fallback: Microsoft Edge Neural ({NEURAL_US_VOICE})\n")
        f.write("window.ETS2027_AUDIO = ")
        json.dump(audio_map, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")

    report = {
        "totalWords": len(words),
        "usHumanWiktionary": len(us_human_keys),
        "usNeuralEdge": len(neural_ok),
        "usTotalCovered": len(words) - len(missing),
        "ukHumanWiktionary": len(uk_human_keys),
        "missing": missing,
        "neuralVoice": NEURAL_US_VOICE,
    }
    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)
    print("=== AUDIO COVERAGE REPORT ===")
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    asyncio.run(main())
