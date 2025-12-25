@echo off
chcp 65001 >nul
title 习惯打卡小程序 - 启动器

echo.
echo ========================================
echo      习惯打卡小程序 - 立即启动
echo ========================================
echo.
echo 正在启动本地服务器...

:: 尝试多个Python命令
python --version >nul 2>&1 && (
    echo ✅ 使用 Python 启动服务器
    echo.
    echo 🌐 访问地址: http://localhost:8080
    echo 📱 在微信中打开上述地址
    echo ⚠️  按 Ctrl+C 停止服务器
    echo.
    python -m http.server 8080
    goto :end
)

python3 --version >nul 2>&1 && (
    echo ✅ 使用 Python3 启动服务器
    echo.
    echo 🌐 访问地址: http://localhost:8080  
    echo 📱 在微信中打开上述地址
    echo ⚠️  按 Ctrl+C 停止服务器
    echo.
    python3 -m http.server 8080
    goto :end
)

:: 如果没有Python，直接打开文件
echo ❌ 未找到Python环境
echo.
echo 💡 直接在浏览器中打开 index.html 文件
echo 然后复制地址栏链接到微信
echo.
start "" "index.html"
echo ✅ 已尝试在浏览器中打开
echo.
echo 🔗 复制浏览器地址栏链接到微信即可使用

:end
echo.
pause