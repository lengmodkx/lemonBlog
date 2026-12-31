export type AnnualThemeId = 'night' | 'pearl' | 'amber' | 'pine';

export interface AnnualThemeConfig {
  id: AnnualThemeId;
  code: string;
  name: string;
  enName: string;
  mode: 'dark' | 'light';
  swatches: [string, string, string, string];
  hexCaption: string;
  cssVars: {
    '--a-bg': string;
    '--a-surface': string;
    '--a-surface-2': string;
    '--a-surface-subtle': string;
    '--a-border': string;
    '--a-border-strong': string;
    '--a-ink': string;
    '--a-ink-2': string;
    '--a-ink-muted': string;
    '--a-accent': string;
    '--a-accent-2': string;
    '--a-accent-soft': string;
    '--a-cta-bg': string;
    '--a-cta-ink': string;
    '--a-dot-off': string;
    '--a-dot-on': string;
    '--a-scrim-center': string;
    '--a-scrim-mid': string;
  };
  waves: {
    horizonColor: string;
    waveColor: string;
    crestColor: string;
    backgroundColor: string;
    lightMode: boolean;
  };
  spotlight: {
    theme: 'dark' | 'light';
    color: string;
    intensity: number;
  };
  borderGlow: {
    glowColor: string;
    backgroundColor: string;
    colors: string[];
  };
  segment: {
    trackColor: string;
    thumbColor: string;
    textColor: string;
    activeTextColor: string;
  };
  gauge: {
    liquidColor: string;
    alertLiquidColor: string;
    glassColor: string;
  };
  flap: {
    tileColor: string;
    textColor: string;
  };
  poster: {
    bg: string;
    cardBg: string;
    cardStroke: string;
    ink: string;
    ink2: string;
    accent: string;
    accent2: string;
    glow1: string;
    glow2: string;
    glow3: string;
  };
}

export const ANNUAL_THEMES: Record<AnnualThemeId, AnnualThemeConfig> = {
  night: {
    id: 'night',
    code: '01',
    name: '夜航黑胶',
    enName: 'Night Atlas',
    mode: 'dark',
    swatches: ['#090A0F', '#1A1E2B', '#E0B980', '#E05246'],
    hexCaption: '#090A0F · #1A1E2B · #E0B980 · #E05246',
    cssVars: {
      '--a-bg': '#090A0F',
      '--a-surface': '#11131C',
      '--a-surface-2': '#171A26',
      '--a-surface-subtle': 'rgba(255, 255, 255, 0.045)',
      '--a-border': 'rgba(232, 220, 198, 0.12)',
      '--a-border-strong': 'rgba(232, 220, 198, 0.24)',
      '--a-ink': '#F4EFE6',
      '--a-ink-2': '#BEB7AA',
      '--a-ink-muted': '#88837B',
      '--a-accent': '#E0B980',
      '--a-accent-2': '#42C8B6',
      '--a-accent-soft': 'rgba(224, 185, 128, 0.14)',
      '--a-cta-bg': '#F4EFE6',
      '--a-cta-ink': '#090A0F',
      '--a-dot-off': 'rgba(244, 239, 230, 0.10)',
      '--a-dot-on': '#D8D1C5',
      '--a-scrim-center': 'rgba(9, 10, 15, 0.78)',
      '--a-scrim-mid': 'rgba(9, 10, 15, 0.44)',
    },
    waves: {
      horizonColor: '#1E1A2E',
      waveColor: '#9C6B3B',
      crestColor: '#F3D6A4',
      backgroundColor: '#090A0F',
      lightMode: false,
    },
    spotlight: {
      theme: 'dark',
      color: '#E0B980',
      intensity: 0.14,
    },
    borderGlow: {
      glowColor: '36 62 72',
      backgroundColor: '#11131C',
      colors: ['#E0B980', '#E05246', '#42C8B6'],
    },
    segment: {
      trackColor: 'rgba(255, 255, 255, 0.06)',
      thumbColor: '#E0B980',
      textColor: '#A9A296',
      activeTextColor: '#090A0F',
    },
    gauge: {
      liquidColor: '#2CB5A5',
      alertLiquidColor: '#E05246',
      glassColor: '#141926',
    },
    flap: {
      tileColor: '#161A26',
      textColor: '#F7F1E6',
    },
    poster: {
      bg: '#090A0F',
      cardBg: 'rgba(17, 19, 28, 0.92)',
      cardStroke: 'rgba(224, 185, 128, 0.28)',
      ink: '#F4EFE6',
      ink2: '#B5AEA1',
      accent: '#E0B980',
      accent2: '#42C8B6',
      glow1: 'rgba(224, 185, 128, 0.28)',
      glow2: 'rgba(66, 200, 182, 0.20)',
      glow3: 'rgba(224, 82, 70, 0.22)',
    },
  },
  pearl: {
    id: 'pearl',
    code: '02',
    name: '欧泊纸白',
    enName: 'Pearl Opal',
    mode: 'light',
    swatches: ['#F3F5F8', '#FFFFFF', '#D63038', '#0F8A7E'],
    hexCaption: '#F3F5F8 · #72D6CC · #D63038 · #111521',
    cssVars: {
      '--a-bg': '#F3F5F8',
      '--a-surface': '#FFFFFF',
      '--a-surface-2': '#F8FAFC',
      '--a-surface-subtle': 'rgba(17, 21, 33, 0.04)',
      '--a-border': 'rgba(17, 21, 33, 0.10)',
      '--a-border-strong': 'rgba(17, 21, 33, 0.20)',
      '--a-ink': '#111521',
      '--a-ink-2': '#454E63',
      '--a-ink-muted': '#6B748A',
      '--a-accent': '#D63038',
      '--a-accent-2': '#0F8A7E',
      '--a-accent-soft': 'rgba(214, 48, 56, 0.10)',
      '--a-cta-bg': '#111521',
      '--a-cta-ink': '#FFFFFF',
      '--a-dot-off': 'rgba(17, 21, 33, 0.09)',
      '--a-dot-on': '#1C2233',
      '--a-scrim-center': 'rgba(243, 245, 248, 0.88)',
      '--a-scrim-mid': 'rgba(243, 245, 248, 0.56)',
    },
    waves: {
      horizonColor: '#B8D8E8',
      waveColor: '#76C7C2',
      crestColor: '#F39E8E',
      backgroundColor: '#F3F5F8',
      lightMode: true,
    },
    spotlight: {
      theme: 'light',
      color: '#D63038',
      intensity: 0.10,
    },
    borderGlow: {
      glowColor: '357 68 54',
      backgroundColor: '#FFFFFF',
      colors: ['#D63038', '#0F8A7E', '#6EA4F5'],
    },
    segment: {
      trackColor: 'rgba(17, 21, 33, 0.06)',
      thumbColor: '#111521',
      textColor: '#505A70',
      activeTextColor: '#FFFFFF',
    },
    gauge: {
      liquidColor: '#14988C',
      alertLiquidColor: '#D63038',
      glassColor: '#E9EFF5',
    },
    flap: {
      tileColor: '#171C29',
      textColor: '#F8FAFC',
    },
    poster: {
      bg: '#F3F5F8',
      cardBg: 'rgba(255, 255, 255, 0.90)',
      cardStroke: 'rgba(17, 21, 33, 0.14)',
      ink: '#111521',
      ink2: '#4B556B',
      accent: '#D63038',
      accent2: '#0F8A7E',
      glow1: 'rgba(114, 214, 204, 0.36)',
      glow2: 'rgba(130, 168, 255, 0.34)',
      glow3: 'rgba(243, 158, 142, 0.34)',
    },
  },
  amber: {
    id: 'amber',
    code: '03',
    name: '琥珀暖晶',
    enName: 'Amber Silica',
    mode: 'light',
    swatches: ['#F5EDE1', '#FFFBF5', '#D94E1F', '#A36D1C'],
    hexCaption: '#F5EDE1 · #F6CF7D · #D94E1F · #1C1317',
    cssVars: {
      '--a-bg': '#F5EDE1',
      '--a-surface': '#FFFBF5',
      '--a-surface-2': '#FAF3E7',
      '--a-surface-subtle': 'rgba(28, 19, 23, 0.045)',
      '--a-border': 'rgba(42, 24, 16, 0.11)',
      '--a-border-strong': 'rgba(42, 24, 16, 0.22)',
      '--a-ink': '#1C1317',
      '--a-ink-2': '#58484F',
      '--a-ink-muted': '#7D6A71',
      '--a-accent': '#D94E1F',
      '--a-accent-2': '#A36D1C',
      '--a-accent-soft': 'rgba(217, 78, 31, 0.11)',
      '--a-cta-bg': '#1C1317',
      '--a-cta-ink': '#FFFBF5',
      '--a-dot-off': 'rgba(28, 19, 23, 0.10)',
      '--a-dot-on': '#2B1F24',
      '--a-scrim-center': 'rgba(245, 237, 225, 0.88)',
      '--a-scrim-mid': 'rgba(245, 237, 225, 0.54)',
    },
    waves: {
      horizonColor: '#E9CFA8',
      waveColor: '#E4975B',
      crestColor: '#F7D388',
      backgroundColor: '#F5EDE1',
      lightMode: true,
    },
    spotlight: {
      theme: 'light',
      color: '#D94E1F',
      intensity: 0.11,
    },
    borderGlow: {
      glowColor: '18 76 50',
      backgroundColor: '#FFFBF5',
      colors: ['#D94E1F', '#E6A84E', '#C25A7C'],
    },
    segment: {
      trackColor: 'rgba(28, 19, 23, 0.065)',
      thumbColor: '#1C1317',
      textColor: '#66545B',
      activeTextColor: '#FFFBF5',
    },
    gauge: {
      liquidColor: '#C97A22',
      alertLiquidColor: '#D94E1F',
      glassColor: '#EFE4D2',
    },
    flap: {
      tileColor: '#22171B',
      textColor: '#FFF6E8',
    },
    poster: {
      bg: '#F5EDE1',
      cardBg: 'rgba(255, 251, 245, 0.90)',
      cardStroke: 'rgba(42, 24, 16, 0.15)',
      ink: '#1C1317',
      ink2: '#5A4A50',
      accent: '#D94E1F',
      accent2: '#A36D1C',
      glow1: 'rgba(245, 164, 96, 0.36)',
      glow2: 'rgba(248, 214, 128, 0.42)',
      glow3: 'rgba(222, 134, 162, 0.28)',
    },
  },
  pine: {
    id: 'pine',
    code: '04',
    name: '午夜松林',
    enName: 'Midnight Pine',
    mode: 'dark',
    swatches: ['#091310', '#13241E', '#52D19E', '#E6BE78'],
    hexCaption: '#091310 · #13241E · #52D19E · #E6BE78',
    cssVars: {
      '--a-bg': '#091310',
      '--a-surface': '#101F1A',
      '--a-surface-2': '#152822',
      '--a-surface-subtle': 'rgba(218, 248, 235, 0.05)',
      '--a-border': 'rgba(186, 238, 216, 0.14)',
      '--a-border-strong': 'rgba(186, 238, 216, 0.28)',
      '--a-ink': '#EDF6F2',
      '--a-ink-2': '#B6CFC5',
      '--a-ink-muted': '#84A396',
      '--a-accent': '#52D19E',
      '--a-accent-2': '#E6BE78',
      '--a-accent-soft': 'rgba(82, 209, 158, 0.15)',
      '--a-cta-bg': '#EDF6F2',
      '--a-cta-ink': '#091310',
      '--a-dot-off': 'rgba(237, 246, 242, 0.11)',
      '--a-dot-on': '#CBE5DA',
      '--a-scrim-center': 'rgba(9, 19, 16, 0.80)',
      '--a-scrim-mid': 'rgba(9, 19, 16, 0.45)',
    },
    waves: {
      horizonColor: '#0E2E2B',
      waveColor: '#258A74',
      crestColor: '#A8F0D2',
      backgroundColor: '#091310',
      lightMode: false,
    },
    spotlight: {
      theme: 'dark',
      color: '#52D19E',
      intensity: 0.15,
    },
    borderGlow: {
      glowColor: '156 60 58',
      backgroundColor: '#101F1A',
      colors: ['#52D19E', '#E6BE78', '#3BA8C4'],
    },
    segment: {
      trackColor: 'rgba(218, 248, 235, 0.07)',
      thumbColor: '#52D19E',
      textColor: '#98B8AC',
      activeTextColor: '#091310',
    },
    gauge: {
      liquidColor: '#3CC68F',
      alertLiquidColor: '#E59A4B',
      glassColor: '#132620',
    },
    flap: {
      tileColor: '#12221D',
      textColor: '#EDF6F2',
    },
    poster: {
      bg: '#091310',
      cardBg: 'rgba(16, 31, 26, 0.92)',
      cardStroke: 'rgba(186, 238, 216, 0.24)',
      ink: '#EDF6F2',
      ink2: '#B0CAC0',
      accent: '#52D19E',
      accent2: '#E6BE78',
      glow1: 'rgba(50, 166, 126, 0.34)',
      glow2: 'rgba(34, 114, 138, 0.30)',
      glow3: 'rgba(230, 190, 120, 0.22)',
    },
  },
};

export const THEME_LIST: AnnualThemeConfig[] = [
  ANNUAL_THEMES.night,
  ANNUAL_THEMES.pearl,
  ANNUAL_THEMES.amber,
  ANNUAL_THEMES.pine,
];
