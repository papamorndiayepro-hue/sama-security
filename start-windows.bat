@echo off
set PORT=8000
echo Lancement de Librairie Touba Darou Rahim sur http://localhost:%PORT%
where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server %PORT%
) else (
  start index.html
)
