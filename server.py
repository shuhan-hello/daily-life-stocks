# Serves the page, and asks Yahoo for prices from the oldest month to now.
# The page cannot ask Yahoo itself, so it asks this helper at /api/chart.
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import urllib.parse
import urllib.request

HOST = "127.0.0.1"
PORT = 8765


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)

        # Only this one path is special. Everything else is a normal file.
        if parsed.path != "/api/chart":
            super().do_GET()
            return

        query = urllib.parse.parse_qs(parsed.query)
        symbol = query.get("symbol", [""])[0]

        # Letters, numbers, and . - = so tickers and NT$ rates both work.
        ok = 1 <= len(symbol) <= 15
        for char in symbol:
            if not (char.isalnum() or char in ".-="):
                ok = False
        if not ok:
            self.send_error(400, "Bad symbol")
            return

        url = (
            "https://query1.finance.yahoo.com/v8/finance/chart/"
            + urllib.parse.quote(symbol)
            + "?interval=1mo&range=max"
        )
        request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})

        try:
            with urllib.request.urlopen(request, timeout=12) as response:
                body = response.read()
        except Exception:
            self.send_error(502, "No price")
            return

        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    print("Open http://127.0.0.1:" + str(PORT) + "/")
    server.serve_forever()
