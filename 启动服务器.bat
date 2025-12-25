@echo off
echo 正在启动习惯打卡小程序服务器...
cd /d "%~dp0"
echo 服务器将在 http://localhost:8000 启动
echo 按 Ctrl+C 停止服务器
echo.
python -m http.server 8000