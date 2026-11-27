@echo off
title FRONTEND - React + Vite (puerto 5173)
cd /d "%~dp0frontend"

where npm >nul 2>nul || (
  echo [ERROR] No se encontro Node.js / npm. Instala Node.js 18 o superior desde nodejs.org
  pause
  exit /b 1
)
node -v

if not exist node_modules (
  echo Instalando dependencias por primera vez, puede tardar unos minutos...
  call npm install
)

call npm run dev
pause
