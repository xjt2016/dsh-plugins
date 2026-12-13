---
'@banzhe/dsh-agent-preset-per-workspace': patch
'@banzhe/dsh-agent-preset-visibility': patch
'@banzhe/dsh-app-notification': patch
'@banzhe/dsh-devcontainer': patch
'@banzhe/dsh-file-link-open': patch
'@banzhe/dsh-git': patch
'@banzhe/dsh-open-in-select': patch
'@banzhe/dsh-picker-browse': patch
'@banzhe/dsh-plan-toggle': patch
'@banzhe/dsh-session-title-rules': patch
'@banzhe/dsh-sidebar-menu-actions': patch
'@banzhe/dsh-web-icons': patch
'@banzhe/dsh-workbench': patch
---

Migrate to DSH 0.3.0-rc.1. Each Bundle now declares `engines.dsh` of `^0.3.0-rc.1` and its `@deepseek-ai/dsh-*` peer ranges are raised to match; installs on DSH 0.2.x are refused with `incompatible-version` rather than loading against APIs that no longer exist. Client Bundles are rebuilt against React 19 and the 0.3.0 client packages, with the slot/service migrations that release requires.
