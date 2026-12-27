# Forge Unload Guard

A tiny extension for [Forge](https://github.com/lllyasviel/stable-diffusion-webui-forge) and [AUTOMATIC1111](https://github.com/AUTOMATIC1111/stable-diffusion-webui) that shows a browser confirmation dialog when you accidentally try to close or refresh the tab — preventing you from losing a running generation or a carefully tuned prompt.

---

## The problem

You're 20 minutes into a large batch, you hit `Ctrl+W` by mistake or your browser auto-refreshes, and everything is gone. There's no undo.

## The solution

This extension hooks into the browser's `beforeunload` event and asks you to confirm before leaving. It's smart enough to stay out of your way when nothing is happening.

---

## Features

- **Confirms before close/refresh** — browser-native "Leave site?" dialog
- **Only warns when busy** (default) — won't nag you when the UI is idle
- **Respects Forge reloads** — silently allows Forge's own "Reloading..." screen to pass through
- **Zero dependencies** — one Python file for settings, one JS file for the guard

---

## Installation

### From the Extensions tab
Use **Install from URL** and paste:
```
https://github.com/cyberdeliaAI/Forge-Unload-Guard.git
```

### Manual install
```bash
cd /path/to/stable-diffusion-webui/extensions
git clone https://github.com/cyberdeliaAI/Forge-Unload-Guard.git
```

Restart the WebUI after installing.

---

## Settings

Found under **Settings → Unload Guard**:

| Setting | Default | Description |
|---------|---------|-------------|
| Enable unload/close confirmation | On | Master toggle for the guard |
| Only warn when generation/queue is active | On | Skip the dialog when the UI is idle |
| Do not warn during Forge's own reload | On | Allow Forge's built-in reload screen to pass without confirmation |

After changing settings, click **Apply settings** and **Reload UI**.

---

## How it works

The extension registers a `beforeunload` listener that checks three things in order:

1. **Is the guard enabled?** — if not, do nothing
2. **Is this a Forge reload?** — if the page shows "Reloading...", let it pass
3. **Is the UI busy?** — checks whether generation is in progress by looking at the interrupt button visibility, generate button state, and internal task flags

Only if all conditions are met does the browser show its native "Leave site?" confirmation. Modern browsers ignore custom messages here for security reasons, so you'll see the browser's default wording.

---

## License

[MIT](LICENSE)
