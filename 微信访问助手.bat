@echo off
chcp 65001 >nul
title 习惯打卡小程序 - 微信访问助手

echo.
echo ========================================
echo     习惯打卡小程序 - 微信访问助手
echo ========================================
echo.
echo 💡 这是一个完整的手动访问方案
echo.

:: 获取文件完整路径
set "CURRENT_DIR=%~dp0"
set "FILE_PATH=%CURRENT_DIR%index.html"

echo 📍 文件路径: %FILE_PATH%
echo.

:: 检查文件是否存在
if not exist "%FILE_PATH%" (
    echo ❌ 错误：未找到 index.html 文件
    echo 请确保在正确的文件夹中运行此脚本
    pause
    exit /b 1
)

echo ✅ 文件检查完成
echo.
echo 📱 微信访问方法：
echo.
echo 🔗 方法1：文件协议访问（推荐）
echo 1. 右键点击 index.html 文件
echo 2. 选择"打开方式" -> "浏览器"（推荐Chrome/Edge）
echo 3. 浏览器打开后，复制地址栏的完整链接
echo 4. 在微信中发送给自己，点击链接即可使用
echo.
echo 🔗 方法2：局域网访问（需要服务器）
echo 1. 安装Python（建议Python 3.8+）
echo 2. 双击运行"智能启动器.py"
echo 3. 使用显示的 http://192.168.x.x:8080 链接
echo 4. 在微信中点击链接即可使用
echo.
echo 🔗 方法3：在线部署（永久访问）
echo 1. 上传所有文件到GitHub Pages/Netlify
echo 2. 获得 https://yourname.github.io/habit-tracker 格式链接
echo 3. 微信中直接点击链接即可使用
echo.

:: 尝试获取本机IP
echo 📍 本机信息：
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i "IPv4" ^| findstr /v "127.0.0.1"') do (
    set "IP=%%a"
    goto :got_ip
)
:got_ip
if defined IP (
    set "IP=%IP: =%"
    echo 🏠 局域网IP: %IP%
    echo 📱 如果有服务器，可访问: http://%IP%:8080
) else (
    echo 🏠 局域网IP: 无法获取
)

echo.
echo 📋 立即操作步骤：
echo 1. 在文件管理器中找到 index.html
echo 2. 右键 -> 打开方式 -> 选择浏览器
echo 3. 复制浏览器地址栏链接
echo 4. 微信中发送给自己并点击
echo.
echo ⚠️  注意事项：
echo - 确保微信版本支持网页应用
echo - 某些功能可能需要HTTPS才能正常工作
echo - 建议使用稳定的网络连接
echo.

:: 询问是否打开文件
set /p "OPEN_FILE=是否现在打开index.html文件？(Y/N): "
if /i "%OPEN_FILE%"=="Y" (
    echo 🔄 正在打开文件...
    start "" "%FILE_PATH%"
    echo ✅ 文件已在默认浏览器中打开
    echo 📋 请复制浏览器地址栏的链接到微信
)

echo.
echo 🎉 完成！享受您的习惯打卡小程序！
echo.
pause