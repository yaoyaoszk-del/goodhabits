@echo off
chcp 65001 >nul 2>&1
title Habit Tracker - WeChat Access Helper

echo.
echo ========================================
echo     Habit Tracker - WeChat Access Helper  
echo ========================================
echo.
echo This script helps you get WeChat access links
echo.

:: Get file path
set "CURRENT_DIR=%~dp0"
set "FILE_PATH=%CURRENT_DIR%index.html"

echo File Path: %FILE_PATH%
echo.

:: Check if file exists
if not exist "%FILE_PATH%" (
    echo ERROR: index.html not found
    echo Please make sure you are in the correct folder
    pause
    exit /b 1
)

echo File check completed
echo.
echo WeChat Access Methods:
echo.
echo Method 1: Direct File Access (Recommended)
echo 1. Right-click index.html file
echo 2. Select "Open with" -^> Browser (Chrome/Edge recommended)
echo 3. After browser opens, copy the complete URL from address bar
echo 4. Send to yourself in WeChat and click the link to use
echo.
echo Method 2: Local Network Access (Requires Server)
echo 1. Install Python (Python 3.8+ recommended)
echo 2. Double-click "Intelligent Launcher.py"
echo 3. Use the displayed http://192.168.x.x:8080 link
echo 4. Click the link in WeChat to use
echo.
echo Method 3: Online Deployment (Permanent Access)
echo 1. Upload all files to GitHub Pages/Netlify
echo 2. Get https://yourname.github.io/habit-tracker format link
echo 3. Directly click the link in WeChat to use
echo.

:: Try to get local IP
echo Local Machine Info:
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i "IPv4" ^| findstr /v "127.0.0.1"') do (
    set "IP=%%a"
    goto :got_ip
)
:got_ip
if defined IP (
    set "IP=%IP: =%"
    echo LAN IP: %IP%
    echo If server running, access: http://%IP%:8080
) else (
    echo LAN IP: Unable to get
)

echo.
echo Immediate Action Steps:
echo 1. Find index.html in file explorer
echo 2. Right-click -^> Open with -^> Select browser
echo 3. Copy browser address bar link
echo 4. Send to yourself in WeChat and click
echo.
echo Important Notes:
echo - Make sure WeChat version supports web apps
echo - Some features may require HTTPS to work properly
echo - Use stable network connection
echo.

:: Ask if user wants to open file
set /p "OPEN_FILE=Open index.html file now? (Y/N): "
if /i "%OPEN_FILE%"=="Y" (
    echo Opening file...
    start "" "%FILE_PATH%"
    echo File opened in default browser
    echo Please copy the browser address bar link for WeChat use
)

echo.
echo Done! Enjoy your Habit Tracker app!
echo.
pause