// Design system theme tokens for Tailwind (brand colors, shadows, radii, etc.)
// Import and use in Tailwind config for consistent theming

const theme = {
  colors: {
    primary: {
      DEFAULT: '#2563eb', // blue-600
      light: '#3b82f6',  // blue-500
      dark: '#1e40af',   // blue-800
      contrast: '#fff',
    },
    secondary: {
      DEFAULT: '#f59e42', // orange-400
      light: '#fbbf24',   // orange-300
      dark: '#b45309',    // orange-700
      contrast: '#fff',
    },
    success: {
      DEFAULT: '#22c55e', // green-500
      contrast: '#fff',
    },
    error: {
      DEFAULT: '#ef4444', // red-500
      contrast: '#fff',
    },
    warning: {
      DEFAULT: '#f59e42', // orange-400
      contrast: '#fff',
    },
    info: {
      DEFAULT: '#0ea5e9', // sky-500
      contrast: '#fff',
    },
    background: {
      DEFAULT: '#f8fafc', // slate-50
      elevated: '#fff',
      muted: '#f1f5f9', // slate-100
    },
    text: {
      DEFAULT: '#0f172a', // slate-900
      secondary: '#334155', // slate-700
      muted: '#64748b', // slate-500
      onPrimary: '#fff',
    },
    border: {
      DEFAULT: '#e2e8f0', // slate-200
      focus: '#2563eb',   // primary
      error: '#ef4444',   // error
    },
  },
  borderRadius: {
    sm: '0.375rem', // 6px
    DEFAULT: '0.75rem', // 12px
    lg: '1.25rem', // 20px
    full: '9999px',
  },
  boxShadow: {
    sm: '0 1px 2px 0 rgba(37,99,235,0.03)',
    DEFAULT: '0 2px 8px 0 rgba(37,99,235,0.08)',
    md: '0 4px 16px 0 rgba(37,99,235,0.12)',
    lg: '0 8px 32px 0 rgba(37,99,235,0.16)',
    focus: '0 0 0 3px rgba(37,99,235,0.25)',
    error: '0 0 0 3px rgba(239,68,68,0.25)',
  },
  fontFamily: {
    sans: [
      'Inter',
      'system-ui',
      'sans-serif',
    ],
  },
};

module.exports = theme;
