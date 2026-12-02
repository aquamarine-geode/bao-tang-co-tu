import http.server
import socketserver
import webbrowser
import os
import sys

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class MuseumHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        # Thiết lập header để hỗ trợ load WebGL, Module JS và Model 3D không bị chặn CORS
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        super().end_headers()

    def guess_type(self, path):
        # Đảm bảo đúng MIME type cho .js, .glb, .gltf, .wasm
        if path.endswith('.js') or path.endswith('.mjs'):
            return 'application/javascript; charset=utf-8'
        if path.endswith('.glb'):
            return 'model/gltf-binary'
        if path.endswith('.gltf'):
            return 'model/gltf+json'
        if path.endswith('.json'):
            return 'application/json; charset=utf-8'
        return super().guess_type(path)

def run_server():
    os.chdir(DIRECTORY)
    # Tự động tìm port trống nếu 8000 đang được dùng
    current_port = PORT
    max_attempts = 10
    httpd = None

    for attempt in range(max_attempts):
        try:
            handler = MuseumHTTPRequestHandler
            httpd = socketserver.TCPServer(("", current_port), handler)
            break
        except OSError:
            print(f"Port {current_port} đang bận, thử port {current_port + 1}...")
            current_port += 1

    if not httpd:
        print("Không thể mở server cục bộ. Hãy thử tắt các ứng dụng đang chiếm port.")
        sys.exit(1)

    url = f"http://localhost:{current_port}"
    print("=" * 60)
    print("  🏛️  BẢO TÀNG NGHỆ THUẬT & ĐIÊU KHẮC 3D ĐANG CHẠY!")
    print(f"  👉 Truy cập tại: {url}")
    print("  👉 Nhấn Ctrl + C để dừng server.")
    print("=" * 60)

    # Tự động mở trình duyệt web
    webbrowser.open(url)

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nĐã dừng server bảo tàng. Tạm biệt!")
        httpd.server_close()

if __name__ == '__main__':
    run_server()
