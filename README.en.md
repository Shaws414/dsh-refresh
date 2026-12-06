# dsh-refresh

[中文](README.md) · [English](README.en.md)

A **Reload page** action in the DeepSeek Harness sidebar foot, directly above **Settings**.

Installing or enabling a plugin often needs the browser bundle to be loaded again before
its UI appears. Until now the only ways were quitting DSH or a hidden developer menu entry,
both of which restart more than necessary. This bundle adds one button that reloads the page
only.

## Where it appears

- Expanded sidebar: a **刷新页面 / Reload page** row under the workspace list, above **设置 / Settings**.
- Collapsed rail: the same action as a 36px icon button.

## What it does

Clicking it calls `location.reload()`. The page reconnects to the Host that is already running:

- **Reloads:** the browser shell, every client plugin bundle, and therefore any UI added since the page loaded.
- **Keeps running:** the Host process, the current session and its history, running agent turns, background jobs, and terminals.

The tooltip states this, so nobody expects a restart. Use the title bar's **应用 → 退出** (or the tray menu)
when a change genuinely needs the whole application to restart, such as a new native dependency.

## Notes

- Pure client plugin: no Host service, no settings, no network requests, no agent tool.
- Styling uses host theme tokens only, so it follows light and dark themes and the 56px rail.
- The reload happens after an 80 ms visual acknowledgement; a reduced-motion preference disables the spin.

## Install

Requires DeepSeek Harness `>= 0.2.2-rc.5` and Node.js `>= 22`.

From GitHub:

```bash
dsh plugin --profile desktop add github:Shaws414/dsh-refresh
```

Enable `dsh-refresh` on the **Plugins** page, then reload the page once — the **Reload page**
row appears in the sidebar foot, above **Settings**. If an older local copy is installed,
remove it first:

```bash
dsh plugin --profile desktop remove dsh-refresh
```

From a local directory (development): **插件 → 添加插件 →** a local directory, or add it to the
profile's `dsh.profile.bundles`. On Windows use an absolute path such as `D:\plugins\dsh-refresh`.

## Publishing

[docs/UPLOAD.md](docs/UPLOAD.md) walks through creating the repository in the browser.
When `github.com` is slow, [docs/API-UPLOAD.md](docs/API-UPLOAD.md) publishes the same tree
through `api.github.com` with `scripts/publish-github.mjs`.

## License

MIT
