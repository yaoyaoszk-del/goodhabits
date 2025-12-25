#!/usr/bin/env python3
"""
习惯打卡小程序 - 智能启动器
支持多种启动方式，优先选择最快的方案
"""

import http.server
import socketserver
import threading
import time
import webbrowser
import os
import sys
from pathlib import Path

def get_local_ip():
    """获取本机局域网IP"""
    try:
        import socket
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except:
        return "localhost"

def start_server():
    """启动HTTP服务器"""
    PORT = 8080
    Handler = http.server.SimpleHTTPRequestHandler
    
    try:
        with socketserver.TCPServer(("", PORT), Handler) as httpd:
            local_ip = get_local_ip()
            
            print("=" * 50)
            print("🚀 习惯打卡小程序 - 服务器启动成功！")
            print("=" * 50)
            print(f"📍 本地访问地址: http://localhost:{PORT}")
            print(f"📱 局域网访问地址: http://{local_ip}:{PORT}")
            print("=" * 50)
            print("📋 使用说明:")
            print("1. 直接在浏览器打开: http://localhost:8080")
            print("2. 在微信中打开: http://192.168.x.x:8080")
            print("3. 将链接发送给微信好友即可使用")
            print("=" * 50)
            print("⚠️  保持此窗口开启，关闭将停止服务")
            print("按 Ctrl+C 停止服务器")
            print("=" * 50)
            
            # 尝试自动打开浏览器
            try:
                webbrowser.open(f"http://localhost:{PORT}")
            except:
                pass
                
            httpd.serve_forever()
            
    except OSError as e:
        if "Address already in use" in str(e):
            print(f"❌ 端口 {PORT} 已被占用，尝试其他端口...")
            # 尝试其他端口
            for alt_port in [3000, 5000, 8081, 9000]:
                try:
                    with socketserver.TCPServer(("", alt_port), Handler) as httpd:
                        local_ip = get_local_ip()
                        print(f"🚀 服务器启动成功！端口: {alt_port}")
                        print(f"📍 访问地址: http://localhost:{alt_port}")
                        print(f"📱 微信访问: http://{local_ip}:{alt_port}")
                        httpd.serve_forever()
                        break
                except:
                    continue
            else:
                print("❌ 所有端口都被占用，请关闭其他服务器或重启电脑")
        else:
            print(f"❌ 启动失败: {e}")
            print("💡 请检查防火墙设置或以管理员身份运行")

def check_python():
    """检查Python环境"""
    print("🔍 检查Python环境...")
    try:
        import sys
        print(f"✅ Python版本: {sys.version}")
        return True
    except:
        print("❌ 未找到Python环境")
        return False

def main():
    """主函数"""
    print("🚀 习惯打卡小程序 - 智能启动器")
    print("=" * 50)
    
    # 检查Python环境
    if not check_python():
        print("\n💡 替代方案:")
        print("1. 直接双击 index.html 文件")
        print("2. 将浏览器地址栏链接发送到微信")
        print("3. 使用其他服务器软件（如XAMPP、VS Code Live Server）")
        return
    
    # 检查文件是否存在
    if not os.path.exists("index.html"):
        print("❌ 未找到 index.html 文件")
        print("请确保在正确的文件夹中运行此脚本")
        return
    
    print("✅ 文件检查完成")
    print("🌐 正在启动服务器...")
    print("-" * 50)
    
    try:
        start_server()
    except KeyboardInterrupt:
        print("\n\n👋 服务器已停止")
    except Exception as e:
        print(f"\n❌ 发生错误: {e}")
        print("\n💡 替代方案:")
        print("1. 右键点击 index.html -> 打开方式 -> 浏览器")
        print("2. 复制浏览器地址栏链接到微信")

if __name__ == "__main__":
    main()