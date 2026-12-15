# Workspace browsing

The vocabulary of the sidebar browser: how Sessions are grouped, ordered, and brought to attention.

## Language

**Session pin**:
A Session that leads its section everywhere it appears. Registry-global: the Host stores the set and every client sees it.
_Avoid_: Favorite, star, top

**Workspace pin**:
A Workspace that leads its own sibling level in the browser. Browser-local: it does not follow the user to another client.
_Avoid_: Favorite workspace, workspace star

**Workspace order**:
The axis ordering Workspace groups against each other: `manual` (the Host registry order, curated by dragging) or `updated` (most recent activity first). Independent of **Session order**.
_Avoid_: Sort order, workspace sort

**Session order**:
The axis ordering Sessions inside one group: `manual` (a saved browser-local arrangement) or `updated` (recency). Independent of **Workspace order**.
_Avoid_: List order

**Sibling level**:
The set of Workspaces directly under the same parent in **Workspace tree** grouping, or the whole flat set when nesting is off. Both **Workspace pin** and **Workspace order** act within one sibling level and never across it.
_Avoid_: Depth, tree level

**Workspace tree**:
The grouping mode that nests Workspaces under their nearest registered ancestor by filesystem path. The nesting is derived, not chosen.
_Avoid_: Hierarchy, folder view

**Ungrouped**:
The trailing bucket for Sessions that no Workspace accounts for. Not a Workspace, so it cannot be pinned and it never participates in **Workspace order**.
_Avoid_: Loose sessions, orphans

**Recency key**:
The timestamp a Workspace is ordered by: the later of its registry `updatedAt` and the newest Session update in its subtree.
_Avoid_: Updated time, activity time
