# Workspace browsing

The vocabulary of the sidebar browser: how Sessions are grouped, ordered, and brought to attention.

## Language

**Session pin**:
A Session the user marked to stand ahead of ordinary Sessions. Registry-global: the Host stores the set and every client sees it. In workspace grouping it leads its own Workspace group; in **By time grouping** it leaves its **Time bucket** for the **Pinned section**. An archived Session never presents as session-pinned.
_Avoid_: Favorite, star, top, folder pin

**Workspace pin**:
A Workspace that leads its own **Sibling level** in workspace grouping. Browser-local: it does not follow the user to another client. It never leaves its parent and never enters the **By time grouping** list, so it must read as a different thing from a **Session pin**.
_Avoid_: Favorite workspace, workspace star, pinned session

**Pinned section**:
The leading section of the **By time grouping** list, labelled "置顶 / Pinned". It holds every visible unarchived **Session pin** regardless of activity state or update time, is omitted while empty, and is read-only. It is distinct from the quick Pinned fold above the browsing list, which lists only resting pinned Sessions and is unchanged.
_Avoid_: Quick Pinned fold, pinned folder, Pinned tab

**By time grouping**:
The browsing mode that partitions ordinary Sessions into **Time buckets** by local calendar day. The selected **Session order** governs only the **Pinned section** there; every **Time bucket** is always newest first.
_Avoid_: Time view grouping order, timeline sort

**Time bucket**:
One local-calendar-day section of the **By time grouping** list: Today, Yesterday, Previous 7 days, or Earlier. Buckets hold only ordinary Sessions, plus archived Sessions while the archive filter shows them; they never hold a row presenting as session-pinned. Empty buckets are omitted.
_Avoid_: Pinned bucket, day group

**Blank session row**:
The provisional selected New Session row before its first prompt. It stays at the very top of every browsing list, ahead of the **Pinned section** and every **Time bucket**; once prompted it becomes an ordinary Session.
_Avoid_: Pinned new session, quick group new item

**Workspace order**:
The axis ordering Workspace groups against each other: `manual` (the Host registry order, curated by dragging) or `updated` (most recent activity first). Independent of **Session order**.
_Avoid_: Sort order, workspace sort

**Session order**:
The axis ordering Sessions inside one group: `manual` (a saved browser-local arrangement) or `updated` (recency). Independent of **Workspace order**. In **By time grouping** it is labelled "Pinned order" and orders only the **Pinned section**; **Time buckets** ignore it and run newest first.
_Avoid_: List order, bucket order, pinned order as a third axis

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
