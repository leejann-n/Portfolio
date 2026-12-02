@echo off
rem Double-click: starts a local server for this folder and opens the browser.
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  echo Python is not installed.
  pause
  exit /b 1
)
echo Keep this window open while viewing. Close it to stop the server.
start "" http://localhost:8020/
python -m http.server 8020 --bind 127.0.0.1
pause
