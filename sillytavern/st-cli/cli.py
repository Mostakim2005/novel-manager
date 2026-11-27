import sys
import os
import argparse
import json

# Ensure src is on sys.path
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "src"))

from st_cli.disk import (
    DEFAULT_ST_ROOT,
    DEFAULT_USER,
    create_backup,
    get_settings_summary,
    list_profiles,
    set_active_profile,
    list_characters,
    list_worlds,
    list_presets,
    export_preset,
    upsert_preset,
    list_character_locks,
    set_character_lock,
    import_character_card,
    import_world_lorebook
)
from st_cli.live import (
    DEFAULT_BRIDGE_URL,
    get_bridge_status,
    send_live_command,
    live_switch_profile,
    live_switch_preset
)
from st_cli.models import (
    discover_models,
    list_tiers,
    set_tier
)
from st_cli.novel_sync import (
    sync_story,
    export_beats,
    import_legacy
)

def output(data, as_json: bool = False):
    if as_json:
        print(json.dumps(data, indent=2, ensure_ascii=False))
    else:
        if isinstance(data, list):
            for item in data:
                if isinstance(item, dict):
                    parts = [f"{k}={v}" for k, v in item.items()]
                    print(" | ".join(parts))
                else:
                    print(str(item))
        elif isinstance(data, dict):
            for k, v in data.items():
                print(f"{k}: {v}")
        else:
            print(str(data))

def main():
    common = argparse.ArgumentParser(add_help=False)
    common.add_argument("--json", action="store_true", help="Output results in machine-readable JSON format.")
    common.add_argument("--st-root", default=DEFAULT_ST_ROOT, help="SillyTavern root directory (default: E:\\SillyTavern).")
    common.add_argument("--user", default=DEFAULT_USER, help="SillyTavern user folder (default: default-user).")
    common.add_argument("--url", default=DEFAULT_BRIDGE_URL, help="SillyTavern bridge URL (default: http://127.0.0.1:8005).")

    parser = argparse.ArgumentParser(
        prog="st-cli",
        description="CLI-Anything Harness for SillyTavern & Novel Manager — Programmatic & Agent Control",
        parents=[common]
    )

    subparsers = parser.add_subparsers(dest="subcommand", required=True)

    # Subcommand: backup
    p_bak = subparsers.add_parser("backup", parents=[common], help="Manage Backups.")
    p_bak.add_argument("action", choices=["create"], help="Action: create backup.")

    # Subcommand: settings
    p_set = subparsers.add_parser("settings", parents=[common], help="Inspect SillyTavern Settings.")
    p_set.add_argument("action", choices=["summary"], help="Action: summary.")

    # Subcommand: profiles
    p_prof = subparsers.add_parser("profiles", parents=[common], help="Manage Connection Profiles.")
    p_prof.add_argument("action", choices=["list", "select"], help="Action: list or select profile.")
    p_prof.add_argument("name", nargs="?", default=None, help="Profile name (required for select).")

    # Subcommand: locks
    p_locks = subparsers.add_parser("locks", parents=[common], help="Manage Character Locks (STCL).")
    p_locks.add_argument("action", choices=["list", "set"], help="Action: list or set lock.")
    p_locks.add_argument("character", nargs="?", default=None, help="Character name (required for set).")
    p_locks.add_argument("profile", nargs="?", default=None, help="Profile name (required for set).")

    # Subcommand: characters
    p_char = subparsers.add_parser("characters", parents=[common], help="Manage Characters.")
    p_char.add_argument("action", choices=["list", "import"], help="Action: list or import character.")
    p_char.add_argument("file", nargs="?", default=None, help="File path to character .png / .json (required for import).")

    # Subcommand: worlds
    p_world = subparsers.add_parser("worlds", parents=[common], help="Manage World Info / Lorebooks.")
    p_world.add_argument("action", choices=["list", "import"], help="Action: list or import lorebook.")
    p_world.add_argument("file", nargs="?", default=None, help="File path to lorebook .json (required for import).")

    # Subcommand: presets
    p_preset = subparsers.add_parser("presets", parents=[common], help="Manage Sampler & System Prompt Presets.")
    p_preset.add_argument("action", choices=["list", "export", "upsert"], help="Action: list, export, or upsert preset.")
    p_preset.add_argument("name_or_file", nargs="?", default=None, help="Preset name or file path.")
    p_preset.add_argument("--out", default=None, help="Output destination for export.")

    # Subcommand: models
    p_models = subparsers.add_parser("models", parents=[common], help="Dynamic Model Tiers & Live Discovery.")
    p_models.add_argument("action", choices=["discover", "tier"], help="Action: discover models or manage tiers.")
    p_models.add_argument("tier_action", nargs="?", choices=["list", "set"], help="Tier action: list or set.")
    p_models.add_argument("tier_name", nargs="?", choices=["workhorse", "prose", "nsfw", "librarian"], help="Target tier name.")
    p_models.add_argument("model_id", nargs="?", help="Model ID to assign.")
    p_models.add_argument("--gateway", default=None, help="Gateway name (cliproxy, nanogpt, or groq).")
    p_models.add_argument("--detour-msgs", type=int, default=None, help="Default detour message window size.")

    # Subcommand: novel
    p_novel = subparsers.add_parser("novel", parents=[common], help="Bidirectional Story Sync & Showrunner Automation.")
    p_novel.add_argument("action", choices=["sync", "export-beats", "import-legacy"], help="Novel action.")
    p_novel.add_argument("story_or_source", nargs="?", help="Story name (for sync/export-beats) or source directory (for import-legacy).")
    p_novel.add_argument("--story", default=None, help="Target story name for import-legacy.")
    p_novel.add_argument("--canonical", default=None, help="Canonical priority filename/pattern for import-legacy.")

    # Subcommand: live
    p_live = subparsers.add_parser("live", parents=[common], help="Live browser session control via Server Plugin bridge.")
    p_live.add_argument("action", choices=["status", "profile", "preset", "exec"], help="Live action.")
    p_live.add_argument("target", nargs="?", default=None, help="Profile/preset name or raw STscript command.")

    args = parser.parse_args()

    # Pre-mutation Auto-Backup hook
    mutating_actions = [
        (args.subcommand == "profiles" and args.action == "select"),
        (args.subcommand == "locks" and args.action == "set"),
        (args.subcommand == "presets" and args.action == "upsert"),
        (args.subcommand == "characters" and args.action == "import"),
        (args.subcommand == "worlds" and args.action == "import"),
        (args.subcommand == "models" and args.action == "tier" and args.tier_action == "set"),
        (args.subcommand == "novel" and args.action in ["sync", "import-legacy"])
    ]
    if any(mutating_actions):
        try:
            create_backup(args.st_root, args.user)
        except Exception as e:
            sys.stderr.write(f"[st-cli warning] Pre-mutation auto-backup failed: {e}\n")

    if args.subcommand == "backup":
        if args.action == "create":
            res = create_backup(args.st_root, args.user)
            output(res, as_json=args.json)

    elif args.subcommand == "settings":
        if args.action == "summary":
            res = get_settings_summary(args.st_root, args.user)
            output(res, as_json=args.json)

    elif args.subcommand == "profiles":
        if args.action == "list":
            profiles = list_profiles(args.st_root, args.user)
            output(profiles, as_json=args.json)
        elif args.action == "select":
            if not args.name:
                parser.error("Profile name required for 'select'")
            ok = set_active_profile(args.name, args.st_root, args.user)
            res = {"success": ok, "profile": args.name}
            output(res, as_json=args.json)
            if not ok:
                sys.exit(1)

    elif args.subcommand == "locks":
        if args.action == "list":
            locks = list_character_locks(args.st_root, args.user)
            output(locks, as_json=args.json)
        elif args.action == "set":
            if not args.character or not args.profile:
                parser.error("Both character and profile required for 'locks set'")
            ok = set_character_lock(args.character, args.profile, args.st_root, args.user)
            res = {"success": ok, "character": args.character, "locked_to": args.profile}
            output(res, as_json=args.json)
            if not ok:
                sys.exit(1)

    elif args.subcommand == "characters":
        if args.action == "list":
            chars = list_characters(args.st_root, args.user)
            output(chars, as_json=args.json)
        elif args.action == "import":
            if not args.file:
                parser.error("Source file required for 'import'")
            dst = import_character_card(args.file, args.st_root, args.user)
            output({"success": True, "imported_to": dst}, as_json=args.json)

    elif args.subcommand == "worlds":
        if args.action == "list":
            w = list_worlds(args.st_root, args.user)
            output(w, as_json=args.json)
        elif args.action == "import":
            if not args.file:
                parser.error("Source file required for 'import'")
            dst = import_world_lorebook(args.file, args.st_root, args.user)
            output({"success": True, "imported_to": dst}, as_json=args.json)

    elif args.subcommand == "presets":
        if args.action == "list":
            p = list_presets(args.st_root, args.user)
            output(p, as_json=args.json)
        elif args.action == "export":
            if not args.name_or_file or not args.out:
                parser.error("Both preset name and --out destination required for 'export'")
            dst = export_preset(args.name_or_file, args.out, args.st_root, args.user)
            output({"success": True, "exported_to": dst}, as_json=args.json)
        elif args.action == "upsert":
            if not args.name_or_file:
                parser.error("Preset file path required for 'upsert'")
            dst = upsert_preset(args.name_or_file, st_root=args.st_root, user=args.user)
            output({"success": True, "upserted_to": dst}, as_json=args.json)

    elif args.subcommand == "models":
        if args.action == "discover":
            res = discover_models(args.url, args.st_root, args.user)
            output(res, as_json=args.json)
        elif args.action == "tier":
            if not args.tier_action or args.tier_action == "list":
                res = list_tiers(args.url, args.st_root, args.user)
                output(res, as_json=args.json)
            elif args.tier_action == "set":
                if not args.tier_name or not args.model_id:
                    parser.error("Both tier_name and model_id required for 'models tier set'")
                res = set_tier(
                    args.tier_name,
                    args.model_id,
                    gateway=args.gateway,
                    detour_messages=args.detour_msgs,
                    url=args.url,
                    st_root=args.st_root,
                    user=args.user
                )
                output(res, as_json=args.json)

    elif args.subcommand == "novel":
        if args.action == "sync":
            if not args.story_or_source:
                parser.error("Story name required for 'novel sync'")
            res = sync_story(args.story_or_source, st_root=args.st_root, user=args.user, url=args.url)
            output(res, as_json=args.json)
        elif args.action == "export-beats":
            if not args.story_or_source:
                parser.error("Story name required for 'novel export-beats'")
            res = export_beats(args.story_or_source, st_root=args.st_root, user=args.user)
            output(res, as_json=args.json)
        elif args.action == "import-legacy":
            if not args.story_or_source or not args.story:
                parser.error("Both source directory and --story required for 'novel import-legacy'")
            res = import_legacy(args.story_or_source, args.story, canonical_file=args.canonical)
            output(res, as_json=args.json)

    elif args.subcommand == "live":
        if args.action == "status":
            st = get_bridge_status(args.url)
            output(st, as_json=args.json)
        elif args.action == "profile":
            if not args.target:
                parser.error("Profile name required for 'live profile'")
            res = live_switch_profile(args.target, args.url)
            output(res, as_json=args.json)
        elif args.action == "preset":
            if not args.target:
                parser.error("Preset name required for 'live preset'")
            res = live_switch_preset(args.target, args.url)
            output(res, as_json=args.json)
        elif args.action == "exec":
            if not args.target:
                parser.error("STscript command required for 'live exec'")
            res = send_live_command(args.target, args.url)
            output(res, as_json=args.json)

if __name__ == "__main__":
    main()
