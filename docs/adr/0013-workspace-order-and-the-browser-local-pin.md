# Workspace order is its own axis, and the Workspace pin is browser-local

The Workspace browser has one `orderBy` setting (`manual` | `updated`), and it never touched Workspace order: `deriveGroups` renders groups in Host registry order, and only Session rows inside a group consult recency (`src/client/tree.ts` `orderByRecency` / `reconcileManualOrder`). Asking the sidebar to sort Workspaces by recency therefore needed a second axis rather than a wider first one, because the two orderings are edited by different gestures and revert for different reasons.

## Two axes, not one

Dropping a Session row calls `setSessionOrder`, which forces `orderBy = 'manual'` (`src/client/stores.ts:127`) — the documented "save a drag order and select Manual" behaviour. Had Workspace order kept riding that same setting, a Session drag would have silently reverted the Workspace order too, and the reverse. `workspaceOrderBy` and `pinnedWorkspaceIds` are stored beside `orderBy` in the same view store, so both are view preferences, but neither write can perturb the other.

Workspace drag stays a Host write: `insertWorkspaceBefore` reorders the durable registry (tree mode restricts it to siblings under one parent). Under `workspaceOrderBy: 'updated'` a drop still writes the registry order and *then* switches the axis to `manual` and raises a toast. Writing without switching was rejected: the rendered order would ignore the write until the user changed modes, so a drag would look like it failed while having already succeeded — an action with no visible consequence is worse than a refused one.

## Why the pin could not be a Host pin

`WorkspaceBaseline` carries exactly one pin set, `pinnedSessionIds`, and the only pin verbs are `workspace/pinSession` and `workspace/unpinSession` (`@deepseek-ai/dsh-api-workspace-controller`). There is no Workspace-level pin collection, and a plugin cannot mint one without a Host-side schema change.

The alternative — emulating a pin by moving the Workspace to the front of the registry with `insertWorkspaceBefore` — was rejected. It consumes the manual order that Workspace drag exists to curate, and it is invisible the moment `workspaceOrderBy` is `updated`, because recency outranks the registry. A pin that stops pinning when you change the sort is not a pin.

So `pinnedWorkspaceIds` lives in the browser view store, alongside `groupExpansion` and `sessionOrderByAccount`. This is a deliberate deviation from `pinnedSessionIds`, which is registry-global and syncs across clients: **a pinned Workspace does not follow you to another browser.** That asymmetry is the price of shipping without a Host change, and it is the single fact most likely to surprise a future reader, which is why this ADR exists. If DSH ever grows a Workspace pin set, the browser-local set becomes a migration source and the asymmetry disappears.

## One rule per sibling level

Recency ordering applies to **every** sibling level, in both `workspace` and `workspace-tree` grouping, and pinned Workspaces lead **their own level only** — they do not escape their parent. The tree is derived from filesystem paths, not from user choice, so a pinned child floating to the root would make the nesting lie about where the directory lives. Pin and sort therefore share one shape: within any level, pinned first (most recently pinned first), then by time.

The sort key is `max(workspace.updatedAt, latest Session updatedAt in its subtree)`. `workspace.updatedAt` alone was rejected because it only advances on registry mutations — renaming, adding, or removing a Session — so working inside an existing Session would never lift its Workspace, and the sort would look broken. Session activity alone was rejected because renaming would not move anything. Parents aggregate their subtree only in tree mode: with no parent-child presentation, aggregation would lift a Workspace for activity the user cannot see is inside it.

Ungrouped is not a Workspace — it is the bucket for Sessions no path accounts for — so it stays last at the root level instead of floating on the strength of one stray Session.

## Consequences

The persisted snapshot stays on `dsh.workspace.view.v5` and the two new fields are optional, like `archivedFilter` before them. Persistence rehydrates by wholesale `setState`, not a merge (`attachPersistence` in `@deepseek-ai/dsh-client-store`), so a pre-existing blob arrives with both fields absent — reading them as `'manual'` and `[]` is what keeps an upgrade from changing anybody's layout. Bumping the key instead would strand every stored `groupExpansion` and `sessionOrderByAccount`, which is a real cost for no schema benefit.

Deleted Workspaces leave the pin set through the same `retainAccountKeys` sweep that prunes `groupExpansion` and `sessionOrderByAccount`.
