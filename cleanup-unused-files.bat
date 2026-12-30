@echo off
setlocal
cd /d "%~dp0"
set "OUT=%~dp0..\Starrbites removed files"
echo Moving unused files to "%OUT%"
echo Nothing is deleted.
pause
call :mv "public\brand\logo-400.png"
call :mv "public\brand\logo-800.png"
call :mv "public\brand\logo-light-400.png"
call :mv "public\brand\logo-light-800.png"
call :mv "public\media\projects\tiiger-trail\site-office.jpg"
echo Done. Check the website, then delete the removed files folder if all is well.
pause
exit /b

:mv
if not exist "%~1" exit /b
set "REL=%~1"
for %%A in ("%OUT%\%~1") do if not exist "%%~dpA" mkdir "%%~dpA"
move /Y "%~1" "%OUT%\%~1" >nul
echo moved %~1
exit /b
