import { defineShortcutsSetup, NavOperations } from '@slidev/types'

export default defineShortcutsSetup((nav: NavOperations) => {
  return [
    {
      key: 'enter',
      fn: () => nav.next(),
      autoRepeat: true,
    },
    {
      key: 'backspace',
      fn: () => nav.prev(),
      autoRepeat: true,
    },
    {
      key: 'shift+enter',
      fn: () => nav.prev(),
      autoRepeat: true,
    },
    // Custom shortcuts for the theme
    {
      key: 'ctrl+d',
      fn: () => {
        // Toggle dark mode
        const html = document.documentElement
        html.classList.toggle('dark')
      },
    },
    {
      key: 'ctrl+f',
      fn: () => {
        // Toggle fullscreen
        if (document.fullscreenElement) {
          document.exitFullscreen()
        } else {
          document.documentElement.requestFullscreen()
        }
      },
    }
  ]
})