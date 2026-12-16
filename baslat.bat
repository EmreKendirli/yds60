@echo off
chcp 65001 >nul
title YDS60 - Ingilizce Calisma Uygulamasi
cd /d "%~dp0"
where python >nul 2>nul
if %errorlevel%==0 (
  python server.py
  goto :eof
)
where py >nul 2>nul
if %errorlevel%==0 (
  py server.py
  goto :eof
)
echo Python bulunamadi. Uygulama dogrudan aciliyor (DeepL cevirisi calismaz, ucretsiz ceviri calisir).
start "" "%~dp0index.html"
pause
