# 习惯打卡小程序 - 智能启动脚本

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "     习惯打卡小程序 - 智能启动器" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 获取当前脚本所在目录
$currentDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Write-Host "📁 应用目录: $currentDir" -ForegroundColor Yellow

# 检查文件是否存在
$indexFile = Join-Path $currentDir "index.html"
if (-not (Test-Path $indexFile)) {
    Write-Host "❌ 错误: 找不到 index.html 文件" -ForegroundColor Red
    Write-Host "请确保所有文件都在同一目录下" -ForegroundColor Yellow
    Read-Host "按回车键退出"
    exit 1
}

Write-Host "✅ 找到 index.html 文件" -ForegroundColor Green

# 检查Python
$pythonAvailable = $false
$pythonPath = $null

# 尝试多个Python命令
$pythonCommands = @("python", "python3", "py", "python.exe", "python3.exe")
foreach ($cmd in $pythonCommands) {
    try {
        $version = & $cmd --version 2>$null
        if ($version -and $version -match "Python") {
            $pythonAvailable = $true
            $pythonPath = $cmd
            Write-Host "✅ 检测到Python: $version" -ForegroundColor Green
            break
        }
    } catch {
        # 忽略错误，继续尝试下一个命令
    }
}

if (-not $pythonAvailable) {
    Write-Host "❌ 未检测到Python" -ForegroundColor Red
    Write-Host ""
    Write-Host "💡 解决方案：" -ForegroundColor Yellow
    Write-Host "1. 安装Python: https://www.python.org/downloads/" -ForegroundColor White
    Write-Host "2. 或在浏览器中直接右键打开 index.html" -ForegroundColor White
    Write-Host "3. 或使用VS Code + Live Server扩展" -ForegroundColor White
    Write-Host ""
    Write-Host "🎯 快速启动方式：" -ForegroundColor Cyan
    Write-Host "右键点击 index.html → 打开方式 → 选择浏览器" -ForegroundColor White
    Write-Host ""
    
    # 提供直接打开选项
    Write-Host "是否要尝试直接用浏览器打开？(Y/N)" -ForegroundColor Yellow
    $choice = Read-Host
    
    if ($choice -eq "Y" -or $choice -eq "y") {
        try {
            Start-Process -FilePath $indexFile
            Write-Host "✅ 已在默认浏览器中打开" -ForegroundColor Green
            Write-Host ""
            Write-Host "⚠️  如果出现错误，请安装Python或使用其他启动方式" -ForegroundColor Yellow
        } catch {
            Write-Host "❌ 无法打开浏览器，请手动打开 index.html 文件" -ForegroundColor Red
        }
        Read-Host "按回车键退出"
        exit 0
    }
} else {
    # 尝试启动Python HTTP服务器
    Write-Host ""
    Write-Host "🚀 正在启动HTTP服务器..." -ForegroundColor Yellow
    
    # 尝试多个端口
    $ports = @(8080, 3000, 5000, 8000)
    $serverStarted = $false
    
    foreach ($port in $ports) {
        try {
            Write-Host "尝试端口 $port..." -ForegroundColor Gray
            
            # 创建临时脚本来启动服务器
            $tempScript = @"
import http.server
import socketserver
import os

os.chdir(r"$currentDir")

PORT = $port
Handler = http.server.SimpleHTTPRequestHandler

try:
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print("服务器启动成功!")
        print(f"访问地址: http://localhost:$port")
        print("按 Ctrl+C 停止服务器")
        print("=" * 50)
        httpd.serve_forever()
except OSError as e:
    if e.errno == 48:  # Address already in use
        print(f"端口 $port 已被占用")
    else:
        print(f"启动服务器失败: {e}")
    exit(1)
"@
            
            # 保存并执行脚本
            $scriptFile = Join-Path $currentDir "temp_server_$port.py"
            $tempScript | Out-File -FilePath $scriptFile -Encoding UTF8
            
            # 启动服务器
            $process = Start-Process -FilePath $pythonPath -ArgumentList $scriptFile -PassThru -WindowStyle Normal
            
            # 等待服务器启动
            Start-Sleep -Seconds 2
            
            if (-not $process.HasExited) {
                Write-Host "✅ 服务器启动成功！" -ForegroundColor Green
                Write-Host ""
                Write-Host "🌐 访问地址: http://localhost:$port" -ForegroundColor Cyan
                Write-Host ""
                Write-Host "⚠️  按 Ctrl+C 停止服务器" -ForegroundColor Yellow
                Write-Host ""
                Write-Host "📱 在浏览器中打开后，你就可以开始使用习惯打卡小程序了！" -ForegroundColor Green
                Write-Host ""
                
                # 自动打开浏览器
                try {
                    Start-Process -FilePath "http://localhost:$port"
                    Write-Host "✅ 已在浏览器中打开应用" -ForegroundColor Green
                } catch {
                    Write-Host "💡 请手动在浏览器中访问: http://localhost:$port" -ForegroundColor Yellow
                }
                
                Write-Host ""
                Write-Host "按 Ctrl+C 停止服务器..." -ForegroundColor Gray
                
                # 等待用户中断
                try {
                    $process.WaitForExit()
                } catch {
                    $process.Kill()
                }
                
                # 清理临时文件
                if (Test-Path $scriptFile) {
                    Remove-Item $scriptFile -Force
                }
                
                $serverStarted = $true
                break
            } else {
                Write-Host "❌ 端口 $port 启动失败" -ForegroundColor Red
                if (Test-Path $scriptFile) {
                    Remove-Item $scriptFile -Force
                }
            }
        } catch {
            Write-Host "❌ 端口 $port 启动失败" -ForegroundColor Red
        }
    }
    
    if (-not $serverStarted) {
        Write-Host ""
        Write-Host "❌ 所有端口都无法启动服务器" -ForegroundColor Red
        Write-Host "💡 请尝试以下替代方案：" -ForegroundColor Yellow
        Write-Host "1. 重启计算机后重试" -ForegroundColor White
        Write-Host "2. 右键点击 index.html 直接打开" -ForegroundColor White
        Write-Host "3. 安装Python后重试" -ForegroundColor White
        Write-Host ""
    }
}

Write-Host ""
Read-Host "按回车键退出"