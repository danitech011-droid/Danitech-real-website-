export function Icon({ name }) {
  const paths = {
    code: <><path d="M8 8 4 12l4 4" /><path d="m16 8 4 4-4 4" /></>,
    phone: <rect x="7" y="2" width="10" height="20" rx="2" />,
    bot: <><rect x="4" y="10" width="16" height="9" rx="2" /><circle cx="12" cy="6" r="2" /><path d="M12 8v2" /></>,
    palette: <path d="M12 3a9 9 0 1 0 0 18h1.2a1.6 1.6 0 0 0 1.5-2.2 1.6 1.6 0 0 1 1.5-2.3H17a4 4 0 0 0 4-4.1A8.9 8.9 0 0 0 12 3Z" />,
    spark: <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />,
    share: <><circle cx="6" cy="12" r="2" /><circle cx="17" cy="6" r="2" /><circle cx="17" cy="18" r="2" /><path d="m8 11 7-4M8 13l7 4" /></>,
    target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" /></>,
    eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
    gear: <><circle cx="12" cy="12" r="3" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" /></>,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
    moon: <path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5Z" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    chat: <path d="M5 17.5 3 21l4-1.5A9 9 0 1 0 5 17.5Z" />,
    send: <path d="m4 12 16-8-6 16-2-6-8-2Z" />,
    drone: <><path d="M12 13v4" /><circle cx="12" cy="11" r="2" /><path d="M4 8h4l2 3M20 8h-4l-2 3M3 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM21 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>,
    chart: <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />,
    tools: <><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.2 2.2-2-2 2.2-2.2Z" /></>,
    home: <path d="M4 11 12 4l8 7v8H4v-8Z" />,
    instagram: <><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.5" /><circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" /></>,
    x: <path d="M5 5l14 14M19 5 5 19" />,
    telegram: <path d="m4 12 16-7-4 16-4-6-8-3Z" />,
    facebook: <path d="M14 9h3V6h-3c-2 0-3 1.2-3 3v2H8v3h3v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1Z" />
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name] || paths.spark}
    </svg>
  )
}

export const serviceIcons = ['code', 'phone', 'bot', 'palette', 'spark', 'share']
export const aboutIcons = ['target', 'eye', 'gear']
