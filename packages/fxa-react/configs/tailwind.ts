/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import containerQueries from '@tailwindcss/container-queries';
import plugin from 'tailwindcss/plugin';
import tailwindcssDir from 'tailwindcss-dir';

const screenSizes = {
  mobileLandscape: '480px',
  tablet: {
    raw: '(min-width: 768px) and (min-height: 481px)',
  },
  desktop: '1024px',
  desktopXl: '1441px',
};

// Colors, spacing, radii, font weights and shadows resolve to CSS variables
// from the design-token layer, imported via fxa-react/styles/index.css: Acorn's
// @mozilla/lit-web-components tokens.css plus
// libs/shared/design-tokens/{legacy,nova-aliases}.css. Values swap with the
// `novaDesignSystem` flag (data-theme="nova" on <html>) — flag off = today's
// values, on = Acorn's tokens.
//
// Function form so opacity modifiers work on var() colors (e.g. bg-blue-500/40):
// plain var() for base utilities (widest support), color-mix only for an
// explicit modifier.
const cssVarColor =
  (varName: string) =>
  ({ opacityValue }: { opacityValue?: string } = {}) => {
    if (
      opacityValue === undefined ||
      String(opacityValue).startsWith('var(--tw-')
    ) {
      return `var(${varName})`;
    }
    return `color-mix(in srgb, var(${varName}) calc(${opacityValue} * 100%), transparent)`;
  };

// Acorn also defines --color-<hue>-50/-100, but as mid and near-black shades
// (ours are the lightest tints), so those two use FxA-only names.
const shadeVar = (hue: string, s: number) =>
  hue !== 'grey' && (s === 50 || s === 100)
    ? `--fxa-color-${hue}-${s}`
    : `--color-${hue}-${s}`;

const ramp = (hue: string, shades: number[]) =>
  Object.fromEntries(shades.map((s) => [s, cssVarColor(shadeVar(hue, s))]));

const hueShades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];

const palette = {
  current: 'currentColor',
  transparent: 'transparent',
  black: cssVarColor('--color-black'),
  white: cssVarColor('--color-white'),
  grey: ramp('grey', [10, 50, 100, 200, 300, 400, 500, 600, 700, 900]),
  pink: ramp('pink', hueShades),
  red: ramp('red', hueShades),
  yellow: ramp('yellow', hueShades),
  orange: ramp('orange', hueShades),
  blue: ramp('blue', hueShades),
  green: ramp('green', hueShades),
  violet: ramp('violet', hueShades),
  purple: ramp('purple', hueShades),
};

const config = {
  // Enable class-based dark mode (toggle via 'dark' class on <html>)
  darkMode: 'class',
  // This targets a standard CRA setup, but can be overridden as needed
  content: ['./src/**/*.tsx', './public/index.html'],
  theme: {
    extend: {
      // Only the steps whose values match an Acorn token; the rest keep
      // Tailwind's defaults.
      spacing: {
        0.5: 'var(--space-xxsmall)',
        1: 'var(--space-xsmall)',
        2: 'var(--space-small)',
        3: 'var(--space-medium)',
        4: 'var(--space-large)',
        6: 'var(--space-xlarge)',
        8: 'var(--space-xxlarge)',
      },
      borderRadius: {
        DEFAULT: 'var(--border-radius-xsmall)',
        lg: 'var(--border-radius-small)',
        xl: 'var(--border-radius-medium)',
        '2xl': 'var(--border-radius-large)',
        '3xl': 'var(--border-radius-xlarge)',
        full: 'var(--border-radius-circle)',
      },
      fontWeight: {
        normal: 'var(--font-weight)',
        semibold: 'var(--font-weight-semibold)',
        bold: 'var(--font-weight-bold)',
        heading: 'var(--font-weight-heading)',
      },
      zIndex: {
        1000: '1000',
        9999: '9999',
      },
      padding: {
        18: '4.5rem',
        33: '8.5rem',
      },
      margin: {
        18: '4.5rem',
        19: '4.75rem',
      },
      flex: {
        2: '2',
        3: '3',
        4: '4',
        5: '5',
        7: '7',
        '50%': '50%',
        '80px': '0 0 80px',
      },
      width: {
        18: '4.5rem',
        22: '5.5rem',
        120: '30rem',
        184: '46rem',
      },
      height: {
        22: '5.5rem',
      },
      minWidth: {
        sm: '27rem',
        12: '3rem',
        16: '4rem',
      },
      minHeight: {
        24: '6rem',
      },
      maxWidth: {
        mobileLandscape: '480px',
        tablet: '768px',
        desktop: '1024px',
        desktopXl: '1441px',
        32: '8rem',
        48: '12rem',
        64: '16rem',
        100: '25rem',
        120: '30rem',
      },
      inset: {
        50: '11.50rem',
        55: '13.75rem',
        ten: '10%',
      },
      boxShadow: {
        sm: 'var(--box-shadow-level-1)',
        DEFAULT: 'var(--box-shadow-level-2)',
        md: 'var(--box-shadow-level-3)',
        lg: 'var(--box-shadow-level-4)',
        // Specific-use focus shadows for input elements
        'input-blue-focus': '0 0 0 1px #0090ED, 0 0 0 3px #C2D8F7',
        'input-grey-focus': '0 0 0 1px #6D6D6E, 0 0 0 3px #E7E7E7',
        'input-red-focus': '0 0 0 1px #C50042, 0 0 0 3px #FFBDC5',
        'tooltip-grey-drop': '0 0 4px rgba(32, 18, 58, 0.24)',
        'card-grey-drop': '0px 2px 14px rgba(58, 57, 68, 0.2)',
      },
      scale: {
        80: '0.8',
      },
      backgroundImage: {
        /* TODO: be able to reference images here, FXA-5745, this is a workaround/hack
         * This style lives `fxa-react` since it's used by content-server and Settings, but the
         * BG image is set in our package TW configs since image paths can't be shared. This will
         * always be overridden but other packages without this set that use fxa-react shared
         * styles can't build without this */
        'ff-logo': 'none',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0.01' },
          '100%': { opacity: '1' },
        },
        rotate: {
          '0%': { transform: 'rotate(0)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'delayed-fade-in': 'fade-in 1s linear 5s forwards',
        spin: 'rotate 0.8s linear infinite',
      },
      listStyleType: {
        circle: 'circle',
      },
      transitionDelay: {
        1200: '1200ms',
        1500: '1500ms',
      },
    },
    screens: screenSizes,
    // for the container-queries plugin
    // allows components to resize based on the size of their parent container
    // instead of the viewport
    containers: screenSizes,
    fontSize: {
      // These classes must be included here
      // To be picked up by fxa-settings' Typography design guide
      // Even if the settings are the same as Tailwind's defaults
      xs: '12px',
      sm: '14px',
      base: '16px',
      lg: '18px',
      xl: '22px',
      xxl: '28px',
      xxxl: '32px',
    },
    fontFamily: {
      body: ['var(--font-family)'],
      header: ['var(--font-family)'],
      mono: [
        'Menlo',
        'Monaco',
        'Consolas',
        '"Liberation Mono"',
        '"Courier New"',
        'monospace',
      ],
    },
    // Palette resolves to design-token CSS variables (see `palette` above).
    colors: palette,
  },
  plugins: [
    // this gives us the same classes as delay-* (for transition),
    // but for animation-delay-* instead
    plugin(({ matchUtilities, theme }) => {
      matchUtilities(
        {
          'animation-delay': (value) => {
            return {
              'animation-delay': value,
            };
          },
        },
        {
          values: theme('transitionDelay'),
        }
      );
    }),
    plugin(function ({ addUtilities }) {
      const customUtilities = {
        '.clip-auto': {
          clip: 'auto',
        },
      };

      addUtilities(customUtilities, ['responsive', 'hover', 'focus'] as object);
    }),
    plugin(function ({ addComponents }) {
      const carets = {
        '.caret-top': {
          borderLeft: '0.75rem solid transparent',
          borderRight: '0.75rem solid transparent',
          borderBottom: '0.75rem solid #fff',
        },
        '.caret-top-default': {
          borderLeft: '0.75rem solid transparent',
          borderRight: '0.75rem solid transparent',
          borderBottom: '0.75rem solid var(--color-grey-500)',
        },
        '.caret-top-error': {
          borderLeft: '0.75rem solid transparent',
          borderRight: '0.75rem solid transparent',
          borderBottom: '0.75rem solid var(--color-red-600)',
        },
        '.caret-bottom': {
          borderLeft: '0.75rem solid transparent',
          borderRight: '0.75rem solid transparent',
          borderBottom: '0.75rem solid #fff',
        },
        '.caret-bottom-default': {
          borderLeft: '0.75rem solid transparent',
          borderRight: '0.75rem solid transparent',
          borderTop: '0.75rem solid var(--color-grey-500)',
        },
        '.caret-bottom-error': {
          borderLeft: '0.75rem solid transparent',
          borderRight: '0.75rem solid transparent',
          borderTop: '0.75rem solid var(--color-red-600)',
        },
      };
      addComponents(carets);
    }),
    tailwindcssDir(),
    containerQueries,
    plugin(function ({ addUtilities, theme }) {
      addUtilities({
        '.text-shadow-cms': {
          textShadow:
            '0px 0px 2px rgb(0 0 0 / .6), 0px 1px 2px rgb(0 0 0 / 0.3), 0px 3px 2px rgb(0 0 0 / 0.1)',
        },
      });
    }),
  ],
  // Workaround for TW's JIT engine, to provide access to all TW classes
  // for styling/debugging in browser DevTools (in dev mode only)
  ...(process.env.NODE_ENV === 'development' && {
    safelist: [{ pattern: /.*/ }],
  }),
};

export default config;
