window.__ModuleLoader__.load({
  id: 'dsh-refresh',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'dshRefresh'

    const zh = {
      label: '刷新页面',
      hint: '重新加载界面，让刚安装的插件出现。只刷新页面：Host 进程、正在运行的会话和后台任务都不会中断。',
      busy: '正在刷新…',
    }

    const en = {
      label: 'Reload page',
      hint: 'Reloads the interface so newly installed plugins appear. Only the page reloads: the Host process, running sessions, and background jobs keep going.',
      busy: 'Reloading…',
    }

    const STYLE_ATTR = 'data-dsh-refresh-style'

    /* Colours, radius, and the focus ring come from host theme tokens so the row
       tracks light and dark themes without owning any palette. */
    const CSS = `
.dshr-button {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: var(--dsh-sidebar-label-gap, 6px);
  width: 100%;
  height: 42px;
  margin: 4px 0;
  padding: 0 calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px));
  box-sizing: border-box;
  border: none;
  border-radius: var(--dsw-radius-md, 12px);
  background: transparent;
  border-inline: var(--dsh-sidebar-paint-inset, 3px) solid transparent;
  background-clip: padding-box;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 14px;
  line-height: 22px;
  cursor: pointer;
  overflow: hidden;
}
@media (hover: hover) {
  .dshr-button:hover { background-color: var(--dsw-alias-interactive-bg-hover); }
}
.dshr-button:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}
.dshr-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
}
.dshr-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dshr-button[data-busy='true'] .dshr-icon svg {
  animation: dshr-spin 900ms linear infinite;
}
@keyframes dshr-spin {
  to { transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) {
  .dshr-button[data-busy='true'] .dshr-icon svg { animation: none; }
}
.dshr-rail {
  flex: none;
  width: 36px;
  height: 36px;
  margin: 4px 0 0;
  justify-content: center;
  gap: 0;
  padding: 0;
  border-inline: 0;
  background-clip: border-box;
}
`

    function ReloadIcon(size) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 16 16',
        fill: 'none',
        'aria-hidden': true,
        focusable: 'false',
      },
      h('path', {
        d: 'M13.1 6.6A5.4 5.4 0 1 0 13.4 8',
        stroke: 'currentColor',
        strokeWidth: 1.4,
        strokeLinecap: 'round',
      }),
      h('path', {
        d: 'M13.3 2.9v3.8H9.5',
        stroke: 'currentColor',
        strokeWidth: 1.4,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      }))
    }

    function ReloadAction(props) {
      const t = props.t
      const wide = props.wide
      const [busy, setBusy] = React.useState(false)

      const reload = React.useCallback(() => {
        if (busy) return
        setBusy(true)
        // One frame of feedback before the document goes away.
        window.setTimeout(() => { window.location.reload() }, 80)
      }, [busy])

      return h('button', {
        type: 'button',
        className: wide ? 'dshr-button' : 'dshr-button dshr-rail',
        title: t('hint'),
        // Wide mode takes its accessible name from the visible label; the rail
        // has no text, so it keeps an explicit one.
        'aria-label': wide ? undefined : t('label'),
        'aria-busy': busy ? 'true' : 'false',
        'data-busy': busy ? 'true' : 'false',
        onClick: reload,
      },
      h('span', { className: 'dshr-icon', 'aria-hidden': 'true' }, ReloadIcon(wide ? 16 : 18)),
      wide ? h('span', { className: 'dshr-label' }, busy ? t('busy') : t('label')) : null)
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style')
          style.setAttribute(STYLE_ATTR, '')
          style.textContent = CSS
          document.head.append(style)
          return () => { style.remove() }
        }, 'dsh-refresh: row styles')

        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-refresh: dictionaries')

        const t = ctx.locale.bind(NS)

        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'dsh-refresh',
          order: 1,
          locale: NS,
        }, (props) => h(ReloadAction, { t, wide: props.wide !== false })))
      },
    }
  },
})
