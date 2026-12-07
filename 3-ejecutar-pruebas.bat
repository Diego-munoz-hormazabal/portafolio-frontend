@echo off
title PRUEBAS - frontend (Karma + Jasmine)
cd /d "%~dp0frontend"

rem Ejecuta las pruebas unitarias del frontend en Chrome sin ventana (ChromeHeadless)
rem y genera el reporte de cobertura en frontend\coverage\html\index.html
if not exist node_modules call npm install
call npm test

echo.
echo Listo.
pause
