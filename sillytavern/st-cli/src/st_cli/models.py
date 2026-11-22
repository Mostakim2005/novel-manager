import os
import json
import urllib.request
import urllib.error

DEFAULT_CPA_URL = "http://127.0.0.1:8317/v1"

def get_tiers_file(st_root: str, user: str) -> str:
    return os.path.join(st_root, "data", user, "novel-manager-tiers.json")

def load_tiers_disk(st_root: str, user: str) -> dict:
    p = get_tiers_file(st_root, user)
    if os.path.isfile(p):
        with open(p, "r", encoding="utf-8") as f:
            return json.load(f)
    return {
        "gateways": {
            "cliproxy": { "base_url": "http://127.0.0.1:8317/v1", "type": "openai-compatible" },
            "groq": { "base_url": "https://api.groq.com/openai/v1", "type": "groq" }
        },
        "tiers": {
            "workhorse": { "label": "Workhorse", "profile": "Tier-Workhorse", "gateway": "cliproxy", "model": "gemini-3.8-flash-high", "default_detour_messages": None },
            "prose": { "label": "Prose Boost", "profile": "Tier-Prose-Boost", "gateway": "cliproxy", "model": "claude-sonnet-5-5-medium", "default_detour_messages": 6 },
            "nsfw": { "label": "Explicit / NSFW", "profile": "Groq-NSFW-120B", "gateway": "groq", "model": "openai/gpt-oss-120b", "fallback_model": "llama-3.3-70b-versatile", "default_detour_messages": 8 },
            "librarian": { "label": "Background Helper", "profile": "Tier-Librarian", "gateway": "cliproxy", "model": "gemini-3.8-flash-high", "default_detour_messages": None }
        }
    }

def save_tiers_disk(data: dict, st_root: str, user: str) -> None:
    p = get_tiers_file(st_root, user)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=4, ensure_ascii=False)

def discover_models(url: str = "http://127.0.0.1:8000", st_root: str = r"E:\SillyTavern", user: str = "default-user") -> dict:
    # 1. Try bridge first
    bridge_ep = f"{url.rstrip('/')}/api/plugins/st-cli-bridge/models/discover"
    try:
        req = urllib.request.Request(bridge_ep, method="GET")
        with urllib.request.urlopen(req, timeout=3) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            if data.get("success"):
                return data["models"]
    except Exception:
        pass

    # 2. Fallback to direct queries
    tiers = load_tiers_disk(st_root, user)
    cpa_models = []
    try:
        req = urllib.request.Request(f"{DEFAULT_CPA_URL}/models", method="GET")
        with urllib.request.urlopen(req, timeout=2) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            cpa_models = [m.get("id") for m in data.get("data", [])]
    except Exception:
        pass

    return {
        "cliproxy": cpa_models,
        "groq": ["openai/gpt-oss-120b", "llama-3.3-70b-versatile", "llama-3.1-8b-instant"],
        "tiers": tiers.get("tiers", {})
    }

def list_tiers(url: str = "http://127.0.0.1:8000", st_root: str = r"E:\SillyTavern", user: str = "default-user") -> dict:
    bridge_ep = f"{url.rstrip('/')}/api/plugins/st-cli-bridge/tiers"
    try:
        req = urllib.request.Request(bridge_ep, method="GET")
        with urllib.request.urlopen(req, timeout=2) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except Exception:
        pass
    return load_tiers_disk(st_root, user)

def set_tier(tier: str, model: str, gateway: str = None, detour_messages: int = None, url: str = "http://127.0.0.1:8000", st_root: str = r"E:\SillyTavern", user: str = "default-user") -> dict:
    payload = {"tier": tier, "model": model}
    if gateway:
        payload["gateway"] = gateway
    if detour_messages is not None:
        payload["detour_messages"] = detour_messages

    bridge_ep = f"{url.rstrip('/')}/api/plugins/st-cli-bridge/tiers/update"
    try:
        req = urllib.request.Request(
            bridge_ep,
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST"
        )
        with urllib.request.urlopen(req, timeout=3) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            if data.get("success"):
                return data["tier"]
    except Exception:
        pass

    # Disk fallback
    data = load_tiers_disk(st_root, user)
    if tier not in data.get("tiers", {}):
        raise ValueError(f"Unknown tier '{tier}'")
    
    data["tiers"][tier]["model"] = model
    if gateway:
        data["tiers"][tier]["gateway"] = gateway
    if detour_messages is not None:
        data["tiers"][tier]["default_detour_messages"] = detour_messages

    save_tiers_disk(data, st_root, user)
    return data["tiers"][tier]
