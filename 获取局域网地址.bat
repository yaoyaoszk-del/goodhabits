@echo off
chcp 65001 >nul
title 局域网访问地址查询

echo ========================================
echo      习惯打卡小程序 - 局域网访问
echo ========================================
echo.

:: 获取本机IP地址
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i "IPv4"') do (
    set ip=%%a
    goto :found
)

:found
set ip=%ip: =%

echo 📍 您的局域网IP地址: %ip%
echo.
echo 🌐 完整的访问地址:
echo http://%ip%:8080
echo.
echo 📱 在微信中点击上述地址即可使用
echo.
echo ⚠️  注意：确保手机和电脑在同一WiFi网络
echo.
pause