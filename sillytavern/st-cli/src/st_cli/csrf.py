import http.cookiejar
import json
import urllib.error
import urllib.request


class STHttpClient:
    """Stdlib HTTP client handling SillyTavern's GET /csrf-token + session cookie jar."""

    def __init__(self, base_url: str = "http://127.0.0.1:8000"):
        self.base_url = base_url.rstrip("/")
        self.cookie_jar = http.cookiejar.CookieJar()
        self.opener = urllib.request.build_opener(
            urllib.request.HTTPCookieProcessor(self.cookie_jar)
        )
        self._csrf_token = None

    def _ensure_csrf(self, timeout: float = 3.0) -> str:
        if not self._csrf_token:
            req = urllib.request.Request(
                f"{self.base_url}/csrf-token",
                headers={"User-Agent": "st-cli/1.0"},
                method="GET",
            )
            with self.opener.open(req, timeout=timeout) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                self._csrf_token = data.get("token", "")
        return self._csrf_token

    def get_json(self, path: str, timeout: float = 3.0) -> dict:
        req = urllib.request.Request(
            f"{self.base_url}{path}",
            headers={"User-Agent": "st-cli/1.0"},
            method="GET",
        )
        with self.opener.open(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))

    def post_json(self, path: str, payload: dict, timeout: float = 10.0) -> dict:
        token = self._ensure_csrf(timeout=min(timeout, 3.0))
        headers = {
            "Content-Type": "application/json",
            "User-Agent": "st-cli/1.0",
        }
        if token:
            headers["X-CSRF-Token"] = token
        req = urllib.request.Request(
            f"{self.base_url}{path}",
            data=json.dumps(payload).encode("utf-8"),
            headers=headers,
            method="POST",
        )
        with self.opener.open(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))
