@echo off
setlocal
cd /d "%~dp0"

set "PORT=8077"
if not "%~1"=="" set "PORT=%~1"

rem --- localizar Python (primero el runtime de DeepSeek Harness, luego el del sistema)
set "PYEXE="
if exist "C:\Users\angel_00am9i8\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe" (
  set "PYEXE=C:\Users\angel_00am9i8\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe"
)
if not defined PYEXE where py >nul 2>nul && set "PYEXE=py"
if not defined PYEXE where python >nul 2>nul && set "PYEXE=python"
if not defined PYEXE (
  echo.
  echo  No se encontro Python en este equipo.
  echo  Alternativa: abre index.html con doble clic desde el explorador de archivos.
  echo.
  pause
  exit /b 1
)

echo.
echo  Quiz del Museo Aeronautico de Maracay
echo  -------------------------------------
echo  http://127.0.0.1:%PORT%/
echo  Kiosco:  http://127.0.0.1:%PORT%/?kiosco=1
echo.
echo  Deja esta ventana abierta mientras usas el quiz.
echo  Cierrala para detener el servidor.
echo.

if /i not "%QUIZ_NO_BROWSER%"=="1" start "" "http://127.0.0.1:%PORT%/"

"%PYEXE%" -m http.server %PORT% --bind 127.0.0.1
