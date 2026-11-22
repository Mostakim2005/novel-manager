import json
import urllib.error
from .csrf import STHttpClient

DEFAULT_BRIDGE_URL = "http://127.0.0.1:8000"


def get_bridge_status(base_url: str = DEFAULT_BRIDGE_URL) -> dict:
    try:
        return STHttpClient(base_url).get_json("/api/plugins/st-cli-bridge/status", timeout=3.0)
    except Exception as e:
        return {"status": "unreachable", "error": str(e)}


def send_live_command(cmd: str, base_url: str = DEFAULT_BRIDGE_URL, timeout_ms: int = 10000) -> dict:
    client = STHttpClient(base_url)
    try:
        return client.post_json(
            "/api/plugins/st-cli-bridge/command",
            {"cmd": cmd, "timeoutMs": timeout_ms},
            timeout=(timeout_ms / 1000.0) + 2.0,
        )
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        try:
            return {"success": False, "status_code": e.code, "error": json.loads(body)}
        except Exception:
            return {"success": False, "status_code": e.code, "error": body}
    except Exception as e:
        return {"success": False, "error": str(e)}


def live_switch_profile(profile_name: str, base_url: str = DEFAULT_BRIDGE_URL) -> dict:
    return send_live_command(f"/profile {profile_name}", base_url=base_url)


def live_switch_preset(preset_name: str, base_url: str = DEFAULT_BRIDGE_URL) -> dict:
    return send_live_command(f"/preset {preset_name}", base_url=base_url)
