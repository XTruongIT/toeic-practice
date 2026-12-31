@echo off
chcp 65001 >nul
title TOEIC Reading Practice — Luu vinh vien vao o D:
cd /d "%~dp0"

where python >nul 2>nul
if %ERRORLEVEL%==0 (
  python "%~dp0toeic_server.py"
  goto :end
)

where py >nul 2>nul
if %ERRORLEVEL%==0 (
  py "%~dp0toeic_server.py"
  goto :end
)

echo Khong tim thay Python. Dang mo truc tiep file HTML (khuyen dung Python de tu luu o D:).
start "" "%~dp0toeic-reading-practice.html"

:end
