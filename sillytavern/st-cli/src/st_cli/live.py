import urllib.request
import urllib.error
import json

DEFAULT_BRIDGE_URL = "http://127.0.0.1:8000"

def get_bridge_status(base_url: str = DEFAULT_BRIDGE_URL) -> dict:
    url = f"{base_url.rstrip('/')}/api/plugins/st-cli-bridge/status"
    req = urllib.request.Request(url, headers={"User-Agent": "st-cli/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=3) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except Exception as e:
        return {"status": "unreachable", "error": str(e)}

def send_live_command(cmd: str, base_url: str = DEFAULT_BRIDGE_URL, timeout_ms: int = 10000) -> dict:
    url = f"{base_url.rstrip('/')}/api/plugins/st-cli-bridge/command"
    payload = json.dumps({"cmd": cmd, "timeoutMs": timeout_ms}).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=payload,
        headers={"Content-Type": "application/json", "User-Agent": "st-cli/1.0"},
        method="POST"
    )
    try:
        with urllib.request.urlopen(req, timeout=(timeout_ms / 1000.0) + 2.0) as resp:
            return json.loads(resp.read().decode("utf-8"))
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
