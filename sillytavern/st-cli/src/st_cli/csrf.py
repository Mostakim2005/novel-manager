import http.cookiejar
import json
import urllib.error
import urllib.request


class STHttpClient:
    """Stdlib HTTP client handling SillyTavern's GET /csrf-token, passwordless user login, and cookie jar."""

    def __init__(self, base_url: str = "http://127.0.0.1:8005", user_handle: str = "default-user"):
        self.base_url = base_url.rstrip("/")
        self.user_handle = user_handle
        self.cookie_jar = http.cookiejar.CookieJar()
        self.opener = urllib.request.build_opener(
            urllib.request.HTTPCookieProcessor(self.cookie_jar)
        )
        self._csrf_token = None
        self._logged_in = False

    def _fetch_csrf(self, timeout: float = 3.0) -> str:
        req = urllib.request.Request(
            f"{self.base_url}/csrf-token",
            headers={"User-Agent": "st-cli/1.0"},
            method="GET",
        )
        with self.opener.open(req, timeout=timeout) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            self._csrf_token = data.get("token", "")
        return self._csrf_token

    def _ensure_csrf(self, timeout: float = 3.0) -> str:
        if not self._csrf_token:
            self._fetch_csrf(timeout=timeout)
        return self._csrf_token

    def _ensure_login(self, timeout: float = 3.0) -> None:
        if self._logged_in or not self.user_handle:
            return
        token = self._ensure_csrf(timeout=timeout)
        headers = {"Content-Type": "application/json", "User-Agent": "st-cli/1.0"}
        if token:
            headers["X-CSRF-Token"] = token
        req = urllib.request.Request(
            f"{self.base_url}/api/users/login",
            data=json.dumps({"handle": self.user_handle}).encode("utf-8"),
            headers=headers,
            method="POST",
        )
        try:
            with self.opener.open(req, timeout=timeout) as _:
                pass
            self._logged_in = True
            self._fetch_csrf(timeout=timeout)
        except urllib.error.HTTPError:
            self._logged_in = True

    def get_json(self, path: str, timeout: float = 3.0) -> dict:
        req = urllib.request.Request(
            f"{self.base_url}{path}",
            headers={"User-Agent": "st-cli/1.0"},
            method="GET",
        )
        try:
            with self.opener.open(req, timeout=timeout) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code == 403 and not self._logged_in:
                self._ensure_login(timeout=timeout)
                req2 = urllib.request.Request(
                    f"{self.base_url}{path}",
                    headers={"User-Agent": "st-cli/1.0"},
                    method="GET",
                )
                with self.opener.open(req2, timeout=timeout) as resp:
                    return json.loads(resp.read().decode("utf-8"))
            raise

    def post_json(self, path: str, payload: dict, timeout: float = 10.0) -> dict:
        def _do_post():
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

        try:
            return _do_post()
        except urllib.error.HTTPError as e:
            if e.code == 403 and not self._logged_in:
                self._ensure_login(timeout=min(timeout, 3.0))
                return _do_post()
            raise
