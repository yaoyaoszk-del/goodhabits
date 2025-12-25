#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
习惯打卡小程序 - 简单启动脚本
"""

import http.server
import socketserver
import os
import webbrowser
import sys
import time

def start_server():
    """启动HTTP服务器"""
    
    # 获取当前脚本所在目录
    current_dir = os.path.dirname(os.path.abspath(__file__))
    
    print("=" * 50)
    print("   习惯打卡小程序 - 启动器")
    print("=" * 50)
    print()
    print(f"📁 应用目录: {current_dir}")
    print()
    
    # 检查index.html是否存在
    index_file = os.path.join(current_dir, "index.html")
    if not os.path.exists(index_file):
        print("❌ 错误: 找不到 index.html 文件")
        print("请确保所有文件都在同一目录下")
        input("按回车键退出...")
        return
    
    print("✅ 找到 index.html 文件")
    print()
    
    # 切换到应用目录
    os.chdir(current_dir)
    
    # 尝试多个端口
    ports = [8080, 3000, 5000, 8000]
    
    for port in ports:
        try:
            print(f"🚀 尝试启动服务器 (端口 {port})...")
            
            Handler = http.server.SimpleHTTPRequestHandler
            
            with socketserver.TCPServer(("", port), Handler) as httpd:
                print("=" * 50)
                print("✅ 服务器启动成功！")
                print(f"🌐 访问地址: http://localhost:{port}")
                print()
                print("📱 正在自动打开浏览器...")
                print("⚠️  按 Ctrl+C 停止服务器")
                print("=" * 50)
                print()
                
                # 等待1秒后打开浏览器
                time.sleep(1)
                
                try:
                    webbrowser.open(f"http://localhost:{port}")
                    print("✅ 已在浏览器中打开应用")
                except:
                    print("💡 请手动在浏览器中访问上述地址")
                
                print()
                print("🎉 你现在可以开始使用习惯打卡小程序了！")
                print()
                
                # 启动服务器
                httpd.serve_forever()
                
        except OSError as e:
            if e.errno == 48:  # Address already in use
                print(f"❌ 端口 {port} 已被占用，尝试下一个端口...")
                continue
            else:
                print(f"❌ 启动服务器失败: {e}")
                continue
    
    # 如果所有端口都失败
    print()
    print("❌ 所有端口都无法启动服务器")
    print()
    print("💡 替代解决方案:")
    print("1. 重启计算机后重试")
    print("2. 右键点击 index.html 直接打开")
    print("3. 使用VS Code + Live Server扩展")
    print("4. 安装Python后重试")
    print()
    
    # 尝试直接打开index.html
    print("是否要尝试直接用浏览器打开 index.html？(y/n): ", end="")
    choice = input().lower()
    
    if choice == 'y' or choice == 'yes':
        try:
            webbrowser.open(f"file://{index_file}")
            print("✅ 已在浏览器中打开")
            print("⚠️  如果出现错误，请使用其他启动方式")
        except:
            print("❌ 无法打开浏览器，请手动打开 index.html 文件")
    
    print()
    input("按回车键退出...")

if __name__ == "__main__":
    try:
        start_server()
    except KeyboardInterrupt:
        print("\n")
        print("👋 感谢使用习惯打卡小程序！")
        print("再见！")
        sys.exit(0)
    except Exception as e:
        print(f"\n❌ 启动失败: {e}")
        print("请检查Python环境或联系技术支持")
        input("按回车键退出...")
        sys.exit(1)