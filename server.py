"""Simple static server for the calculator.
Run:  python server.py   then open http://localhost:8000
"""
import http.server
import socketserver
import webbrowser
import os

PORT = 8000
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "static"))


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        print("[server]", fmt % args)


socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("", PORT), Handler) as httpd:
    url = f"http://localhost:{PORT}"
    print(f"Calculator running at {url}  (press Ctrl+C to stop)")
    try:
        webbrowser.open(url)
    except Exception:
        pass
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
