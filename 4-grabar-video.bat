@echo off
title VIDEO - recorrido automatico con Playwright
cd /d "%~dp0frontend"
echo Requiere backend (1) y frontend (2) corriendo.
if not exist node_modules call npm install
echo Instalando navegador Chromium para Playwright (solo la primera vez)...
call npx playwright install chromium
call npm run video
pause
