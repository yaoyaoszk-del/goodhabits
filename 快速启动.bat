@echo off
chcp 65001 >nul
echo ========================================
echo      习惯打卡小程序 - 快速启动
echo ========================================
echo.

echo 正在检查环境...
echo.

:: 尝试Python
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo ✅ 检测到Python环境
    echo 🚀 启动HTTP服务器...
    echo.
    echo 访问地址: http://localhost:8080
    echo 按 Ctrl+C 停止服务器
    echo.
    python -m http.server 8080
    goto :end
)

:: 尝试Python3
python3 --version >nul 2>&1
if %errorlevel% == 0 (
    echo ✅ 检测到Python3环境
    echo 🚀 启动HTTP服务器...
    echo.
    echo 访问地址: http://localhost:8080
    echo 按 Ctrl+C 停止服务器
    echo.
    python3 -m http.server 8080
    goto :end
)

:: 尝试py命令
py --version >nul 2>&1
if %errorlevel% == 0 (
    echo ✅ 检测到Python环境
    echo 🚀 启动HTTP服务器...
    echo.
    echo 访问地址: http://localhost:8080
    echo 按 Ctrl+C 停止服务器
    echo.
    py -m http.server 8080
    goto :end
)

echo ❌ 未找到Python环境
echo.
echo 💡 解决方案：
echo 1. 安装Python: https://www.python.org/downloads/
echo 2. 右键点击 index.html 文件 → 打开方式 → 选择浏览器
echo 3. 使用VS Code + Live Server扩展
echo.
echo 🎯 推荐快速启动方式：
echo 右键点击 index.html → 打开方式 → 选择浏览器
echo.
echo 是否要尝试直接打开 index.html？(Y/N)
set /p choice=
if /i "%choice%"=="Y" (
    start "" "index.html"
    echo ✅ 已在默认浏览器中打开
) else (
    echo 请手动打开 index.html 文件
)

:end
echo.
pause