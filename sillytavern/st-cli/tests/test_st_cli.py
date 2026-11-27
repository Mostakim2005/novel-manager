import unittest
import sys
import os
import json
import tempfile
import shutil

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src"))

from st_cli.disk import (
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
from st_cli.models import (
    load_tiers_disk,
    save_tiers_disk,
    set_tier,
    list_tiers
)

class TestSTCli(unittest.TestCase):

    def setUp(self):
        self.test_dir = tempfile.mkdtemp()
        self.user_dir = os.path.join(self.test_dir, "data", "test-user")
        os.makedirs(os.path.join(self.user_dir, "characters"), exist_ok=True)
        os.makedirs(os.path.join(self.user_dir, "worlds"), exist_ok=True)
        os.makedirs(os.path.join(self.user_dir, "OpenAI Settings"), exist_ok=True)

        self.settings_path = os.path.join(self.user_dir, "settings.json")
        settings_data = {
            "main_api": "openai",
            "oai_settings": {
                "chat_completion_source": "groq",
                "preset_settings_openai": "Groq - Uncensored RP"
            },
            "extension_settings": {
                "connectionManager": {
                    "selectedProfile": "Profile-A",
                    "profiles": [
                        {"id": "p1", "name": "Profile-A", "mode": "cc", "api": "groq"},
                        {"id": "p2", "name": "Profile-B", "mode": "cc", "api": "custom"}
                    ]
                },
                "SillyTavern-CharacterLocks": {
                    "characterLocks": {
                        "Seraphina": {
                            "connectionProfile": "Profile-A"
                        }
                    }
                }
            }
        }
        with open(self.settings_path, "w", encoding="utf-8") as f:
            json.dump(settings_data, f)

    def tearDown(self):
        shutil.rmtree(self.test_dir, ignore_errors=True)

    def test_backup_and_summary(self):
        res = create_backup(st_root=self.test_dir, user="test-user")
        self.assertTrue(res["success"])
        self.assertTrue(os.path.isfile(res["backup_path"]))

        summary = get_settings_summary(st_root=self.test_dir, user="test-user")
        self.assertEqual(summary["selected_profile"], "Profile-A")
        self.assertEqual(summary["active_preset"], "Groq - Uncensored RP")
        self.assertIn("Seraphina", summary["character_locks"])

    def test_list_and_set_locks(self):
        locks = list_character_locks(st_root=self.test_dir, user="test-user")
        self.assertIn("Seraphina", locks)

        ok = set_character_lock("Alex", "Profile-B", st_root=self.test_dir, user="test-user")
        self.assertTrue(ok)
        locks = list_character_locks(st_root=self.test_dir, user="test-user")
        self.assertEqual(locks["Alex"]["connectionProfile"], "Profile-B")

    def test_presets_export_and_upsert(self):
        preset_file = os.path.join(self.user_dir, "OpenAI Settings", "TestPreset.json")
        with open(preset_file, "w", encoding="utf-8") as f:
            f.write('{"temperature": 0.8}')

        out_dest = os.path.join(self.test_dir, "exported.json")
        exp = export_preset("TestPreset", out_dest, st_root=self.test_dir, user="test-user")
        self.assertTrue(os.path.isfile(exp))

        new_preset = os.path.join(self.test_dir, "NewPreset.json")
        with open(new_preset, "w", encoding="utf-8") as f:
            f.write('{"temperature": 1.0}')

        up = upsert_preset(new_preset, st_root=self.test_dir, user="test-user")
        self.assertTrue(os.path.isfile(up))
        presets = list_presets(st_root=self.test_dir, user="test-user")
        names = [p["name"] for p in presets]
        self.assertIn("NewPreset", names)

    def test_list_profiles(self):
        profs = list_profiles(st_root=self.test_dir, user="test-user")
        self.assertEqual(len(profs), 2)
        self.assertTrue(profs[0]["active"])
        self.assertFalse(profs[1]["active"])

    def test_set_active_profile(self):
        ok = set_active_profile("Profile-B", st_root=self.test_dir, user="test-user")
        self.assertTrue(ok)
        profs = list_profiles(st_root=self.test_dir, user="test-user")
        self.assertFalse(profs[0]["active"])
        self.assertTrue(profs[1]["active"])

    def test_model_tiers_disk_and_set(self):
        tiers = load_tiers_disk(st_root=self.test_dir, user="test-user")
        self.assertIn("workhorse", tiers["tiers"])
        self.assertEqual(tiers["tiers"]["workhorse"]["model"], "gemini-3.8-flash-high")

        updated = set_tier(
            tier="prose",
            model="claude-sonnet-5-5-medium",
            detour_messages=7,
            url="http://invalid-url-triggers-fallback:9999",
            st_root=self.test_dir,
            user="test-user"
        )
        self.assertEqual(updated["model"], "claude-sonnet-5-5-medium")
        self.assertEqual(updated["default_detour_messages"], 7)

    def test_novel_sync_includes_premise_backstage_and_locks(self):
        from st_cli import novel_sync
        res = novel_sync.sync_story("example-story", st_root=self.test_dir, user="test-user")
        self.assertTrue(res["success"])
        self.assertEqual(res["locked_world"], "example-story-canon")

        with open(res["character_card"], "r", encoding="utf-8") as f:
            card = json.load(f)
        self.assertEqual(card["spec"], "chara_card_v2")
        self.assertEqual(card["data"]["extensions"]["world"], "example-story-canon")
        self.assertIn("Premise", card["description"])

        with open(res["lorebook"], "r", encoding="utf-8") as f:
            lore = json.load(f)
        comments = [e["comment"] for e in lore["entries"].values()]
        self.assertIn("Secret Plots & Off-Screen World", comments)
        self.assertIn("Public World Lore", comments)
        self.assertTrue(os.path.isfile(res["guides_lorebook"]))

        with open(self.settings_path, "r", encoding="utf-8") as f:
            s = json.load(f)
        self.assertEqual(
            s["extension_settings"]["SillyTavern-WorldInfoLocks"]["characterLocks"]["example-story"],
            ["example-story-canon"],
        )
        self.assertEqual(
            s["extension_settings"]["SillyTavern-CharacterLocks"]["characterLocks"]["example-story-nsfw"]["connectionProfile"],
            "NSFW - Value (DeepSeek V4.1 Heretic)",
        )
        self.assertTrue(os.path.isfile(res["nsfw_character_card"]))

    def test_novel_sync_keeps_only_arc_and_latest_chapter_summary_constant(self):
        from st_cli import novel_sync
        from unittest import mock

        tmp_story = os.path.join(self.test_dir, "mock-story")
        os.makedirs(os.path.join(tmp_story, "summaries"), exist_ok=True)
        for name in ("arc01-summary.md", "ch01-summary.md", "ch02-summary.md", "ch03-summary.md"):
            with open(os.path.join(tmp_story, "summaries", name), "w", encoding="utf-8") as f:
                f.write(f"Summary for {name}")

        with mock.patch.object(novel_sync, "get_story_dir", return_value=tmp_story):
            res = novel_sync.sync_story("mock-story", st_root=self.test_dir, user="test-user")
        self.assertTrue(res["success"])
        with open(res["lorebook"], "r", encoding="utf-8") as f:
            lore = json.load(f)
        by_comment = {e["comment"]: e for e in lore["entries"].values()}
        self.assertTrue(by_comment["Summary: arc01-summary.md"]["constant"])
        self.assertFalse(by_comment["Summary: ch01-summary.md"]["constant"])
        self.assertFalse(by_comment["Summary: ch02-summary.md"]["constant"])
        self.assertTrue(by_comment["Summary: ch03-summary.md"]["constant"])

    def test_csrf_client_initialization(self):
        from st_cli.csrf import STHttpClient
        client = STHttpClient("http://127.0.0.1:8000/")
        self.assertEqual(client.base_url, "http://127.0.0.1:8000")
        self.assertIsNone(client._csrf_token)

if __name__ == "__main__":
    unittest.main()
