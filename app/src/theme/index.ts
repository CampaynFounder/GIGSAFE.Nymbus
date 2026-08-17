import { extendTheme } from '@mui/joy/styles';

/**
 * Nymbus Joy UI Theme
 * Extracted from https://nymbus-joy.nymbus.com/design-system/foundations/color
 * Source: nymbus_designs.md (CSS variables from the design system site)
 *
 * Primary: #2569EC (vibrant blue)
 * Font: DM Sans (primary), Inter (fallback)
 * Radius: 0.625rem (10px)
 * Shadow: tile shadow with subtle multi-layer approach
 */
const nymbusTheme = extendTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: {
          50: '#F4F7FE',   // --ui-primary-200 / --primary-subtle
          100: '#D3E1FB',  // --ui-primary-180
          200: '#A8C3F7',  // --ui-primary-160
          300: '#6696F2',  // --ui-primary-120
          400: '#2569EC',  // --ui-primary (main)
          500: '#2569EC',  // --primary
          600: '#1E54BD',  // --ui-primary-080 / --primary-hover
          700: '#163F8E',  // --interactive-active
          800: '#0A1628',  // dark variant
          900: '#000714',  // --ui-black
          solidBg: '#2569EC',
          solidHoverBg: '#1E54BD',
          solidActiveBg: '#163F8E',
          softBg: '#F4F7FE',
          softColor: '#2569EC',
          outlinedBorder: '#2569EC',
          outlinedColor: '#2569EC',
        },
        success: {
          50: '#DAECE3',   // --ui-succ-200
          100: '#DAECE3',
          200: '#DAECE3',
          300: '#28A76A',  // --ui-succ-120
          400: '#08874A',  // --ui-succ / --feedback-success
          500: '#08874A',
          600: '#06704d',
          700: '#055a3e',
          800: '#04432f',
          900: '#022d20',
          solidBg: '#08874A',
          softBg: '#DAECE3',
          softColor: '#08874A',
        },
        warning: {
          50: '#FCF0E6',   // --ui-warn-200
          100: '#FCF0E6',
          200: '#FCF0E6',
          300: '#E08533',  // --ui-warn-120
          400: '#B45209',  // --ui-warn / --feedback-warning
          500: '#B45209',
          600: '#934408',
          700: '#723506',
          800: '#512605',
          900: '#301703',
          solidBg: '#B45209',
          softBg: '#FCF0E6',
          softColor: '#B45209',
        },
        danger: {
          50: '#FFF1F0',   // --ui-err-200
          100: '#FFF1F0',
          200: '#FFF1F0',
          300: '#FF2B44',  // --ui-err-120
          400: '#BF002E',  // --ui-err / --feedback-error / --destructive
          500: '#BF002E',
          600: '#990025',
          700: '#73001b',
          800: '#4d0012',
          900: '#260009',
          solidBg: '#BF002E',
          softBg: '#FFF1F0',
          softColor: '#BF002E',
        },
        neutral: {
          50: '#F9F9F9',   // --ui-grey-09
          100: '#F0F0F2',  // --ui-grey-08 / --muted / --secondary
          200: '#DCDEE0',  // --ui-grey-07 / --border
          300: '#C7C9CB',  // --ui-grey-06
          400: '#A0A3A6',  // --ui-grey-05
          500: '#8F9295',  // --ui-grey-04 / --text-tertiary
          600: '#74777A',  // --ui-grey-03
          700: '#5C6066',  // --ui-grey-02 / --text-secondary / --muted-foreground
          800: '#37393D',  // --ui-grey-01
          900: '#1B2028',  // --ui-grey-00 / --surface-inverse
        },
        background: {
          body: '#F9F9F9',       // --dashboard-background
          surface: '#FFFFFF',    // --surface-primary
          level1: '#F9F9F9',     // --surface-secondary / --ui-grey-09
          level2: '#F0F0F2',     // --surface-tertiary / --ui-grey-08
          level3: '#DCDEE0',
        },
        text: {
          primary: '#000714',    // --ui-black / --foreground
          secondary: '#5C6066',  // --ui-grey-02 / --text-secondary
          tertiary: '#8F9295',   // --ui-grey-04 / --text-tertiary
        },
        divider: '#DCDEE0',      // --border / --ui-grey-07
        focusVisible: '#2569EC', // --ring / --border-focus
      },
    },
    dark: {
      palette: {
        primary: {
          50: '#0A1628',
          100: '#163F8E',
          200: '#1E54BD',
          300: '#2569EC',
          400: '#6696F2',
          500: '#6696F2',
          600: '#A8C3F7',
          700: '#D3E1FB',
          800: '#F4F7FE',
          900: '#FFFFFF',
          solidBg: '#2569EC',
          solidHoverBg: '#6696F2',
          softBg: 'rgba(37,105,236,0.12)',
          softColor: '#6696F2',
        },
        neutral: {
          50: '#1B2028',
          100: '#111827',
          200: '#1f2937',
          300: '#37393D',
          400: '#5C6066',
          500: '#74777A',
          600: '#8F9295',
          700: '#A0A3A6',
          800: '#C7C9CB',
          900: '#FFFFFF',
        },
        background: {
          body: '#1B2028',
          surface: '#1B2028',
          level1: '#111827',
          level2: '#1f2937',
          level3: '#37393D',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#C7C9CB',
          tertiary: '#A0A3A6',
        },
        divider: '#74777A',
      },
    },
  },
  fontFamily: {
    body: '"DM Sans", "Inter", system-ui, sans-serif',
    display: '"DM Sans", "Inter", system-ui, sans-serif',
    code: '"Geist Mono", monospace',
  },
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    xl2: '1.5rem',
    xl3: '1.875rem',
    xl4: '2.25rem',
  },
  radius: {
    xs: '0.375rem',  // 6px - rounded-sm
    sm: '0.5rem',    // 8px - rounded-md
    md: '0.625rem',  // 10px - rounded-lg (--radius)
    lg: '0.75rem',   // 12px - rounded-xl
    xl: '1rem',      // 16px - rounded-2xl
  },
  shadow: {
    sm: '0 1px 2px 0 rgba(0,0,0,0.05)',
    md: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)',
    lg: '0 0 0 1px rgba(0,0,0,0.08), 0 2px 8px -2px rgba(0,0,0,0.06), 0 6px 12px -2px rgba(0,0,0,0.06)', // --shadow-tile
  },
  components: {
    JoyCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: '0.75rem',
          border: '1px solid',
          borderColor: theme.vars.palette.divider,
          boxShadow: 'none',
        }),
      },
    },
    JoySheet: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: '0.625rem',
          border: '1px solid',
          borderColor: theme.vars.palette.divider,
        }),
      },
    },
    JoyButton: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: '0.5rem',
        },
      },
    },
    JoyInput: {
      styleOverrides: {
        root: {
          borderRadius: '0.5rem',
          '--Input-focusedHighlight': '#2569EC',
          color: 'var(--joy-palette-text-primary)',
        },
        input: {
          color: 'var(--joy-palette-text-primary)',
          '&::placeholder': {
            color: 'var(--joy-palette-text-tertiary)',
            opacity: 1,
          },
        },
      },
    },
    JoyTextarea: {
      styleOverrides: {
        root: {
          borderRadius: '0.5rem',
          color: 'var(--joy-palette-text-primary)',
        },
        textarea: {
          color: 'var(--joy-palette-text-primary)',
          '&::placeholder': {
            color: 'var(--joy-palette-text-tertiary)',
            opacity: 1,
          },
        },
      },
    },
    JoySelect: {
      styleOverrides: {
        root: {
          borderRadius: '0.5rem',
          color: 'var(--joy-palette-text-primary)',
        },
        button: {
          color: 'var(--joy-palette-text-primary)',
        },
        listbox: {
          backgroundColor: 'var(--joy-palette-background-surface)',
          border: '1px solid var(--joy-palette-divider)',
          color: 'var(--joy-palette-text-primary)',
        },
      },
    },
    JoyOption: {
      styleOverrides: {
        root: {
          color: 'var(--joy-palette-text-primary)',
          '&:hover': {
            backgroundColor: 'var(--joy-palette-background-level1)',
          },
          '&[aria-selected="true"]': {
            backgroundColor: 'var(--joy-palette-background-level2)',
            color: 'var(--joy-palette-text-primary)',
          },
        },
      },
    },
    JoyFormLabel: {
      styleOverrides: {
        root: {
          color: 'var(--joy-palette-text-secondary)',
        },
      },
    },
    JoyFormHelperText: {
      styleOverrides: {
        root: {
          color: 'var(--joy-palette-text-tertiary)',
        },
      },
    },
    JoyChip: {
      styleOverrides: {
        root: {
          borderRadius: '0.375rem',
          fontWeight: 500,
        },
      },
    },
    JoyTable: {
      styleOverrides: {
        root: {
          '--TableCell-headBackground': 'var(--joy-palette-background-level1)',
          '& thead th': {
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.025em',
            textTransform: 'uppercase' as const,
            color: 'var(--joy-palette-text-secondary)',
          },
        },
      },
    },
  },
});

export default nymbusTheme;
