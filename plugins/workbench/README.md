# @banzhe/dsh-workbench

The sidebar's Workspace browsing region, the Session hero's Workspace picker, and the foldable browsing groups that lead the list, delivered as one Bundle that **replaces** the shipped `ui-workspace` row.

[中文版](./README.zh-CN.md)

A Web Client [DSH](https://github.com/deepseek-ai/deepseek-harness) Bundle for the **web** profile.

## What it contributes

- `sidebar.workspaces` — the whole browsing region: the unread/pinned/running folds, section header, search, the grouped/flat Session tree as the fourth fold, the "Show more" watermark, Workspace dialogs, and the Session row's leading/trailing/hover seats.
- `conversation.hero.workspace` — the picker in the blank-Session hero and the New Session view.
- The `uiWorkspace` client service, the `useWorkspaces` / `useWorkspaceAccess` root hooks, the `workspace` locale namespace, and the navigation shortcuts (new session, session search, add workspace, rename, fork, archive).
- **Browsing folds** — the list is four independent, collapsible groups: **Unread** (Sessions finished while unread, pinned or not), **Pinned** (pinned Sessions at rest, with no live work and no finish reminder), **Running** (Sessions running themselves or over running subagent work, pinned or not), and the browsing list itself — **All workspaces**, or **All sessions** in the one-list view — always last, open by default, and folded without losing its "Show more" state, group expansion or scroll position. The state leads and the pin follows it: a pinned Session lists under Running while it works, under Unread when it finishes unread, and only then under Pinned, so a pin never hides work that needs a look; its dot still reports its real state, running, finished-unread or waiting on the user. Subagent Sessions take no row of their own, at any depth: delegated work reaches the region through the lead Session that spawned it, which carries the running dot. A quick group's rows are the browsing list's own rows — the same status dots, one-at-a-time hover cards, row menu, hover actions, pin mark, rename and relative time, with reordering left to the tree. Each of those rows also names its Session's Workspace on a second line, set quieter under the title, because one quick group mixes Sessions from every Workspace; the browsing list's own rows stay single-line. Each quick group's header carries its count, and the region draws no title or total above the folds: the Running and Unread headers render even at zero, an empty Pinned fold renders nothing, and the browsing list's fold always renders. It persists nothing and refreshes nothing: opening a row goes through the workspace owner's navigation, which is what clears an unread finish, and the rows' actions are the same slot entries the tree uses. In the desktop shell the same model drives the Windows taskbar pulse: indeterminate while Sessions run and nothing is waiting on the user or finished-unread, cleared otherwise, and a pinned Session at rest is not a notification; a browser is inert. This is where the retired `@banzhe/dsh-session-attention` panel's content now lives.
- **View options** — the **By time** view keeps the selected provisional New Session row at the very top, followed by a leading **Pinned** section holding every visible unarchived pinned Session regardless of activity state or update time (the section is omitted while empty). The remaining ordinary Sessions are partitioned into local-calendar-day buckets (Today / Yesterday / Previous 7 days / Earlier); empty buckets are omitted and every bucket is always ordered newest updated first, independently of the Session order axis. In this view the axis is labelled **Pinned order** and orders only the pinned section: Last updated sorts it by recency, Manual keeps the saved relative order of its pinned rows from the flat and workspace views. Pinned rows leave their time buckets; archived rows still in the pin set never enter the pinned section and stay grayed in their time buckets when the archived filter shows them, returning to the top once unarchived. The pinned section and buckets are read-only — drag reordering stays with the flat and workspace views. The quick Pinned fold above the list is independent and unchanged: it still holds only resting pinned Sessions. Pinned Session rows use an accent-filled pin labelled “Pinned session”, distinct from a pinned Workspace's neutral pin labelled “Pinned workspace”. The **Show Unread / Pinned / Running** toggle hides the three quick folds so only the browsing list remains; the choice persists with the view preferences.
- **Workspace order and Workspace pins** — ordering is two independent axes: **Workspace order** (between Workspaces) and **Session order** (inside a group), and neither move perturbs the other. Under **Last updated** every sibling level sorts newest first: a Workspace's time is the later of its registry mutation and its Session activity, and in the Workspace tree a parent aggregates its whole subtree. **Ungrouped** is not a Workspace, so it stays last. A **pinned Workspace** leads its own level only — it never escapes its parent and never enters the By time list — with the most recently pinned first, and its row carries a resting neutral pin glyph labelled “Pinned workspace” (the entry point is the Workspace row menu). This differs visibly from a pinned Session's accent pin labelled “Pinned session”. The Workspace pin set is a browser-local view preference, unlike the registry-global Session pin set, so it does not follow the user to another client. Dragging a Workspace under **Last updated** still writes the registry order and then switches the axis back to **Manual** with a notice, since the recency view would otherwise render the drop invisibly. The flat and by-time views have no Workspace groups, so the axis is hidden from the menu there.
- Its own `cordis.patch.yml` disables the shipped `ui-workspace` row and inserts this Bundle as `workbench-personal`. Exactly one row may own those slots and the `uiWorkspace` service, so the two are never active together.

Behaviour is a fork of the shipped plugin at DSH `0.2.2-rc.2`; `ui-schedule`, `ui-open-in-app`, the directory pickers, `ui-context-menu` and this workspace's other Bundles keep contributing through the same slot declarations.

## Install

npm:

```sh
dsh plugin --profile web add @banzhe/dsh-workbench
```

Local checkout (the Bundle's `dsh.bundle` patch is what replaces the shipped row):

```sh
pnpm install
pnpm --filter @banzhe/dsh-workbench build
dsh plugin --profile web add link:$(pwd)/plugins/workbench
```

Remove:

```sh
dsh plugin --profile web remove @banzhe/dsh-workbench
```

Rebuild after a source change and restart `dsh web`: the profile's client modules are read from `lib/`, and no client HMR watches this directory.

## Credits

The workspace browsing region and picker are forked from `@deepseek-ai/dsh-client-ui-workspace` in [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) (`packages/client/ui-workspace`), MIT, copyright DeepSeek.

The In work model is adapted from the `session-attention` Bundle this repository carried until it was retired (MIT); its last source is in git history.

## License

MIT
