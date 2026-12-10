const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export function Icon({ name, ...rest }) {
  switch (name) {
    case 'instagram':
      return (<svg {...base} {...rest}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></svg>);
    case 'facebook':
      return (<svg {...base} {...rest}><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z" /></svg>);
    case 'youtube':
      return (<svg {...base} {...rest}><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10 9 5 3-5 3Z" fill="currentColor" /></svg>);
    case 'linkedin':
      return (<svg {...base} {...rest}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>);
    case 'whatsapp':
      return (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...rest}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3Z" /></svg>);
    case 'mail':
      return (<svg {...base} {...rest}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>);
    case 'pin':
      return (<svg {...base} {...rest}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>);
    case 'play':
      return (<svg viewBox="0 0 16 18" fill="currentColor" aria-hidden="true" {...rest}><path d="M0 1.6v14.8a1 1 0 0 0 1.5.9l13-7.4a1 1 0 0 0 0-1.8L1.5.7A1 1 0 0 0 0 1.6Z" /></svg>);
    case 'quote':
      return (<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" {...rest}><path d="M13 7C7.5 8.6 4 12.9 4 18.6V25h9v-9H8.4c.4-3.3 2.4-5.6 5.6-6.7Zm15 0c-5.5 1.6-9 5.9-9 11.6V25h9v-9h-4.6c.4-3.3 2.4-5.6 5.6-6.7Z" /></svg>);
    case 'turn':
      return (<svg {...base} {...rest}><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" /><path d="M18 3v4h-4M6 21v-4h4" /></svg>);
    case 'heart':
      return (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...rest}><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2 0 3.5 1.1 5.4 3.2 1.9-2.1 3.4-3.2 5.4-3.2 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21Z" /></svg>);
    default:
      return null;
  }
}
