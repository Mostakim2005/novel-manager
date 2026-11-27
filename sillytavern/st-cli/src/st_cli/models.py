import json
import os
import urllib.request
from .csrf import STHttpClient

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
            "cliproxy": {"base_url": "http://127.0.0.1:8317/v1", "type": "openai-compatible"},
            "nanogpt": {"base_url": "https://nano-gpt.com/api/v1", "native_base": "https://nano-gpt.com/api", "type": "nanogpt"}
        },
        "tiers": {
            "workhorse": {"label": "SFW Story (Hydrogen Med)", "profile": "Hydrogen - Medium", "gateway": "cliproxy", "model": "gemini-4-hydrogen-xhigh", "default_detour_messages": None},
            "prose": {"label": "SFW Prose (Sonnet 5.5 Med)", "profile": "Sonnet 5.5 - Medium", "gateway": "cliproxy", "model": "claude-sonnet-5-5-high", "default_detour_messages": 6},
            "nsfw": {"label": "NSFW Account Default (DeepSeek Heretic)", "profile": "NSFW - 2. Reliable Budget (DeepSeek V4.1 Heretic)", "gateway": "nanogpt", "model": "pqhaz/DeepSeek-V4.1-Flash-1017-heretic", "default_detour_messages": 8},
            "librarian": {"label": "Background Helper (Neon)", "profile": "Neon - Medium", "gateway": "cliproxy", "model": "gemini-3.8-flash-high", "default_detour_messages": None}
        }
    }


def save_tiers_disk(data: dict, st_root: str, user: str) -> None:
    p = get_tiers_file(st_root, user)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=4, ensure_ascii=False)


def discover_models(url: str = "http://127.0.0.1:8005", st_root: str = r"E:\SillyTavern", user: str = "default-user") -> dict:
    try:
        data = STHttpClient(url).get_json("/api/plugins/st-cli-bridge/models/discover", timeout=3.0)
        if data.get("success"):
            return data["models"]
    except Exception:
        pass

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


def list_tiers(url: str = "http://127.0.0.1:8005", st_root: str = r"E:\SillyTavern", user: str = "default-user") -> dict:
    try:
        return STHttpClient(url).get_json("/api/plugins/st-cli-bridge/tiers", timeout=2.0)
    except Exception:
        pass
    return load_tiers_disk(st_root, user)


def set_tier(
    tier: str,
    model: str,
    gateway: str = None,
    detour_messages: int = None,
    url: str = "http://127.0.0.1:8005",
    st_root: str = r"E:\SillyTavern",
    user: str = "default-user",
) -> dict:
    payload = {"tier": tier, "model": model}
    if gateway:
        payload["gateway"] = gateway
    if detour_messages is not None:
        payload["detour_messages"] = detour_messages

    try:
        data = STHttpClient(url).post_json("/api/plugins/st-cli-bridge/tiers/update", payload, timeout=3.0)
        if data.get("success"):
            return data["tier"]
    except Exception:
        pass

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
