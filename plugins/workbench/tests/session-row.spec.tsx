// @vitest-environment jsdom
/**
 * The browsing list's Session row on its own: a row handed no second line draws
 * the cells it always has, unwrapped, and a row handed one stacks them over it.
 */
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it } from 'vitest'
import type { WorkspaceId } from '@deepseek-ai/dsh-api-workspace-controller/client'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import { zh } from '../src/client/locales.ts'
import { ProjectRowItem, SessionNodeItem } from '../src/client/rows/Rows.tsx'
import rowCss from '../src/client/rows/Rows.module.css'
import type { GroupNode, SessionNode } from '../src/client/tree.ts'

/** The locale seat, reduced to the labels the row reads: all empty, so a row's text is its own. */
const t = (() => '') as never

/** The real Simplified Chinese labels, for the resting pin text. */
const zhT = ((key: string, params?: Record<string, string | number>): string => {
  const template = (zh as Record<string, string>)[key] ?? key
  if (params === undefined) return template
  return template.replace(/\{(\w+)\}/g, (match: string, name: string) => name in params ? String(params[name]) : match)
}) as never

const node = (over: Partial<SessionNode> = {}): SessionNode => ({
  id: 's1' as SessionId,
  title: 'Session one',
  blank: false,
  running: false,
  runningSubagentCount: 0,
  completed: false,
  pinned: false,
  archived: false,
  updatedAt: 0,
  ...over,
})

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

let roots: Root[] = []

afterEach(() => {
  act(() => { for (const root of roots) root.unmount() })
  roots = []
  document.body.replaceChildren()
})

/** Mount one row; the slot seats are the shell's, stubbed to draw nothing. */
function mount(extra: { readonly secondaryLabel?: string } & Record<string, unknown> = {}): HTMLElement {
  const host = document.createElement('div')
  document.body.append(host)
  const root = createRoot(host)
  roots.push(root)
  const ignore = (() => undefined) as never
  act(() => {
    root.render(createElement(SessionNodeItem, {
      node: node(),
      currentId: undefined,
      now: 0,
      onOpen: ignore,
      onRenameRequest: ignore,
      renderSlot: (() => null) as never,
      renderFactorySlot: (() => null) as never,
      useContextMenuTarget: (() => false) as never,
      useContextMenu: (() => ({ getTriggerProps: () => ({}) })) as never,
      useSessionAccess: (() => true) as never,
      t,
      ...extra,
    } as never))
  })
  const row = host.firstElementChild
  if (!(row instanceof HTMLElement)) throw new Error('the row drew no element')
  return row
}

describe('Session row', () => {
  it('draws its cells unwrapped when it carries no second line', () => {
    const row = mount()
    // Leading cell, title, trailing details, action strip: the row's own children.
    expect(row.children).toHaveLength(4)
    expect(row.textContent).toBe('Session one')
    expect(row.querySelectorAll('[data-row-key]')).toHaveLength(0)
  })

  it("stacks a second line under the row's own line when it carries one", () => {
    const row = mount({ secondaryLabel: 'alpha' })
    expect(row.children).toHaveLength(2)
    // The row's own cells keep their layout inside the first line.
    expect(row.children[0]?.children).toHaveLength(4)
    expect(row.children[0]?.textContent).toBe('Session one')
    expect(row.children[1]?.textContent).toBe('alpha')
    // The second line is a label, not a row.
    expect(row.querySelectorAll('[data-row-key]')).toHaveLength(0)
  })

  it('marks a pinned session with the accent pin and the session-specific label', () => {
    const row = mount({ node: node({ pinned: true }), t: zhT })
    const pin = row.querySelector('[role="img"]')
    expect(pin?.getAttribute('aria-label')).toBe('已置顶会话')
    expect(pin?.getAttribute('title')).toBe('已置顶会话')
    expect(pin?.className).toContain(rowCss.pinIndicator)
    expect(pin?.className).toContain(rowCss.pinIndicatorSession)
  })

  it('keeps a pinned workspace pin neutral and names the workspace', () => {
    const host = document.createElement('div')
    document.body.append(host)
    const root = createRoot(host)
    roots.push(root)
    const ignore = (() => undefined) as never
    const group: GroupNode = {
      key: 'ws',
      workspaceId: 'ws' as WorkspaceId,
      cwd: '/projects/ws',
      createdAt: 1,
      label: 'Workspace one',
      pinned: true,
      sessionCount: 0,
      expanded: true,
      containsCurrent: false,
      running: false,
      completedUnread: false,
      sessions: [],
    }
    act(() => {
      root.render(createElement(ProjectRowItem, {
        group,
        onToggle: ignore,
        onCreate: ignore,
        renderFactorySlot: (() => null) as never,
        useContextMenuTarget: (() => false) as never,
        useContextMenu: (() => ({ getTriggerProps: () => ({}) })) as never,
        useWorkspaceAccess: (() => true) as never,
        t: zhT,
      } as never))
    })
    const pin = host.querySelector('[role="img"]')
    expect(pin?.getAttribute('aria-label')).toBe('已置顶工作区')
    expect(pin?.getAttribute('title')).toBe('已置顶工作区')
    expect(pin?.className).toContain(rowCss.pinIndicator)
    expect(pin?.className).not.toContain(rowCss.pinIndicatorSession)
  })
})
