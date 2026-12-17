@echo off
rem Naima's launcher for cmd, committed with the project in its tracker folder. When the program is there and
rem Deno is (beside this file in .bin\, or on the PATH) it runs Naima at once, without PowerShell's start-up;
rem otherwise it runs naima.ps1 beside it, which repairs a missing Deno or program and then runs Naima.
rem Written by naima init and naima update from the program's src/core/launchers/naima.cmd: never edit it here.
rem   naima-tracker\naima.cmd COMMAND ARGUMENTS
if not exist "%~dp0naima\naima.ts" goto repair
if exist "%~dp0.bin\deno.exe" set "PATH=%~dp0.bin;%PATH%"
where deno >nul 2>nul || goto repair
deno run -A "%~dp0naima\naima.ts" %*
exit /b %ERRORLEVEL%
:repair
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0naima.ps1" %*
exit /b %ERRORLEVEL%
