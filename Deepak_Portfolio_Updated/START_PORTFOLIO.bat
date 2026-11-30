@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto python
start "" http://localhost:8765
py -m http.server 8765 --bind 127.0.0.1
goto end
:python
where python >nul 2>nul
if errorlevel 1 goto fallback
start "" http://localhost:8765
python -m http.server 8765 --bind 127.0.0.1
goto end
:fallback
start "" "%~dp0index.html"
:end
