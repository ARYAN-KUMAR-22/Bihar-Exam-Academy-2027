@echo off
title Bihar Exam Academy 2027
cd /d "%~dp0"
echo Starting Bihar Exam Academy 2027 ...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\serve.ps1"
if errorlevel 1 (
  echo.
  echo The local server could not start. Opening index.html directly instead.
  start "" "%~dp0index.html"
  pause
)
