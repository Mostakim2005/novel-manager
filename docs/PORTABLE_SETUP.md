# Portable Setup Guide — `novel-manager` & SillyTavern

This guide explains how to set up `novel-manager` and its SillyTavern automation stack on a fresh Windows PC in under 5 minutes.

## Prerequisites
1. **Node.js** (v18 or newer)
2. **Python** (v3.10 or newer)
3. **Git**
4. **CLIProxyAPI** (or direct API keys for Groq/OpenRouter)

## 1. Clone the Unified Repository
```powershell
git clone https://github.com/Mostakim2005/novel-manager.git "C:\Users\<user>\Documents\Agentic Harness\Novel Manager"
cd "C:\Users\<user>\Documents\Agentic Harness\Novel Manager"
```

## 2. Deploy Automation Stack to SillyTavern
Run the 1-command deployer pointing to your SillyTavern installation path:
```powershell
powershell -ExecutionPolicy Bypass -File .\sillytavern\sync-to-st.ps1 -StRoot "E:\SillyTavern"
```
This automatically:
- Installs the server plugin (`st-cli-bridge`).
- Installs both UI extensions (`st-cli-bridge`, `novel-manager-st`).
- Deploys sampler presets and `novel-manager-tiers.json`.
- Creates `st-cli.cmd` in `%USERPROFILE%\.local\bin\`.

## 3. Verify CLI Operation
Verify that `st-cli` is accessible from your terminal:
```powershell
st-cli settings summary --json
st-cli models discover --json
```

## 4. Sync Your First Story
To initialize the template story in SillyTavern:
```powershell
st-cli novel sync example-story --json
```
Launch SillyTavern and reload (`Ctrl + F5`). The Character Card, Lorebook, and Scoped Detour strip will be active immediately.
