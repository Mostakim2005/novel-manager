import os
import json
import shutil
import tempfile
from datetime import datetime

DEFAULT_ST_ROOT = r"E:\SillyTavern"
DEFAULT_USER = "default-user"


def atomic_write_text(path: str, text: str) -> None:
    parent = os.path.dirname(os.path.abspath(path))
    os.makedirs(parent, exist_ok=True)
    fd, tmp_path = tempfile.mkstemp(prefix=".tmp_", dir=parent)
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="") as f:
            f.write(text)
        os.replace(tmp_path, path)
    except BaseException:
        try:
            if os.path.exists(tmp_path):
                os.unlink(tmp_path)
        except OSError:
            pass
        raise


def atomic_write_json(path: str, data: dict) -> None:
    atomic_write_text(path, json.dumps(data, indent=4, ensure_ascii=False))

def get_user_dir(st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> str:
    return os.path.join(st_root, "data", user)

def get_settings_path(st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> str:
    return os.path.join(get_user_dir(st_root, user), "settings.json")

def load_settings(st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> dict:
    path = get_settings_path(st_root, user)
    if not os.path.isfile(path):
        return {}
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

def save_settings(settings: dict, st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> None:
    path = get_settings_path(st_root, user)
    atomic_write_json(path, settings)

def create_backup(st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> dict:
    settings_path = get_settings_path(st_root, user)
    if not os.path.isfile(settings_path):
        raise FileNotFoundError(f"settings.json not found: {settings_path}")
    stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
    backup_dir = os.path.join(st_root, "backups", "st-cli")
    os.makedirs(backup_dir, exist_ok=True)
    backup_file = os.path.join(backup_dir, f"settings_{stamp}.json")
    shutil.copy2(settings_path, backup_file)
    return {"success": True, "backup_path": backup_file, "timestamp": stamp}

def get_settings_summary(st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> dict:
    s = load_settings(st_root, user)
    ext_s = s.get("extension_settings", {})
    cm = ext_s.get("connectionManager", {})
    cl = ext_s.get("SillyTavern-CharacterLocks", {}) or ext_s.get("characterLocks", {})

    return {
        "main_api": s.get("main_api", "unknown"),
        "chat_completion_source": s.get("oai_settings", {}).get("chat_completion_source", "unknown"),
        "selected_profile": cm.get("selectedProfile", ""),
        "available_profiles": [p.get("name") for p in cm.get("profiles", [])],
        "active_preset": s.get("oai_settings", {}).get("preset_settings_openai", "Default"),
        "character_locks": cl.get("characterLocks", cl.get("locks", {}))
    }

def list_profiles(st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> list:
    s = load_settings(st_root, user)
    cm = s.get("extension_settings", {}).get("connectionManager", {})
    profiles = cm.get("profiles", [])
    active = cm.get("selectedProfile", "")
    res = []
    for p in profiles:
        item = dict(p)
        item["active"] = (p.get("name") == active)
        res.append(item)
    return res

def set_active_profile(name: str, st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> bool:
    s = load_settings(st_root, user)
    if "extension_settings" not in s:
        s["extension_settings"] = {}
    if "connectionManager" not in s["extension_settings"]:
        s["extension_settings"]["connectionManager"] = {"selectedProfile": "", "profiles": []}
    
    profiles = s["extension_settings"]["connectionManager"].get("profiles", [])
    matched = [p for p in profiles if p.get("name") == name]
    if not matched:
        return False
    
    s["extension_settings"]["connectionManager"]["selectedProfile"] = name
    save_settings(s, st_root, user)
    return True

def list_characters(st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> list:
    char_dir = os.path.join(get_user_dir(st_root, user), "characters")
    if not os.path.isdir(char_dir):
        return []
    items = []
    for f in os.listdir(char_dir):
        if f.lower().endswith(('.png', '.json')):
            full_p = os.path.join(char_dir, f)
            items.append({
                "filename": f,
                "name": os.path.splitext(f)[0].replace("default_", ""),
                "size_bytes": os.path.getsize(full_p),
                "modified": os.path.getmtime(full_p)
            })
    return sorted(items, key=lambda x: x["name"])

def list_worlds(st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> list:
    world_dir = os.path.join(get_user_dir(st_root, user), "worlds")
    if not os.path.isdir(world_dir):
        return []
    items = []
    for f in os.listdir(world_dir):
        if f.lower().endswith('.json'):
            full_p = os.path.join(world_dir, f)
            try:
                with open(full_p, "r", encoding="utf-8") as wf:
                    data = json.load(wf)
                    entries = len(data.get("entries", {}))
            except Exception:
                entries = 0
            items.append({
                "filename": f,
                "name": os.path.splitext(f)[0],
                "entries_count": entries
            })
    return sorted(items, key=lambda x: x["name"])

def list_presets(st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> list:
    preset_dir = os.path.join(get_user_dir(st_root, user), "OpenAI Settings")
    if not os.path.isdir(preset_dir):
        return []
    items = []
    for f in os.listdir(preset_dir):
        if f.lower().endswith('.json'):
            full_p = os.path.join(preset_dir, f)
            items.append({
                "filename": f,
                "name": os.path.splitext(f)[0]
            })
    return sorted(items, key=lambda x: x["name"])

def export_preset(name: str, out_path: str, st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> str:
    safe_name = os.path.splitext(os.path.basename(name))[0]
    preset_path = os.path.join(get_user_dir(st_root, user), "OpenAI Settings", f"{safe_name}.json")
    if not os.path.isfile(preset_path):
        raise FileNotFoundError(f"Preset not found: {preset_path}")
    shutil.copy2(preset_path, out_path)
    return os.path.abspath(out_path)

def upsert_preset(file_or_name: str, preset_data: dict = None, st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> str:
    preset_dir = os.path.join(get_user_dir(st_root, user), "OpenAI Settings")
    os.makedirs(preset_dir, exist_ok=True)

    if preset_data is not None:
        safe_name = os.path.splitext(os.path.basename(file_or_name))[0]
        dst = os.path.join(preset_dir, f"{safe_name}.json")
        if os.path.isfile(dst):
            shutil.copy2(dst, f"{dst}.bak")
        atomic_write_json(dst, preset_data)
        return dst
    else:
        if not os.path.isfile(file_or_name):
            raise FileNotFoundError(f"Preset file not found: {file_or_name}")
        safe_name = os.path.splitext(os.path.basename(file_or_name))[0]
        dst = os.path.join(preset_dir, f"{safe_name}.json")
        if os.path.isfile(dst):
            shutil.copy2(dst, f"{dst}.bak")
        shutil.copy2(file_or_name, dst)
        return dst

def list_character_locks(st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> dict:
    s = load_settings(st_root, user)
    ext_s = s.get("extension_settings", {})
    cl = ext_s.get("SillyTavern-CharacterLocks", {}) or ext_s.get("characterLocks", {})
    return cl.get("characterLocks", cl.get("locks", {}))

def set_character_lock(character: str, profile: str, st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> bool:
    s = load_settings(st_root, user)
    if "extension_settings" not in s:
        s["extension_settings"] = {}
    if "SillyTavern-CharacterLocks" not in s["extension_settings"]:
        s["extension_settings"]["SillyTavern-CharacterLocks"] = {"characterLocks": {}}
    
    cl = s["extension_settings"]["SillyTavern-CharacterLocks"]
    if "characterLocks" not in cl:
        cl["characterLocks"] = {}
    
    cl["characterLocks"][character] = {
        "connectionProfile": profile
    }
    save_settings(s, st_root, user)
    return True

def import_character_card(src_path: str, st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> str:
    if not os.path.isfile(src_path):
        raise FileNotFoundError(f"Source character file not found: {src_path}")
    char_dir = os.path.join(get_user_dir(st_root, user), "characters")
    os.makedirs(char_dir, exist_ok=True)
    dst = os.path.join(char_dir, os.path.basename(src_path))
    shutil.copy2(src_path, dst)
    return dst

def import_world_lorebook(src_path: str, st_root: str = DEFAULT_ST_ROOT, user: str = DEFAULT_USER) -> str:
    if not os.path.isfile(src_path):
        raise FileNotFoundError(f"Source lorebook file not found: {src_path}")
    world_dir = os.path.join(get_user_dir(st_root, user), "worlds")
    os.makedirs(world_dir, exist_ok=True)
    dst = os.path.join(world_dir, os.path.basename(src_path))
    shutil.copy2(src_path, dst)
    return dst
