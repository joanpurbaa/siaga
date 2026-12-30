import { Platform } from 'react-native';

export const Colors = {
  // 2.1 Utama
  blue: '#1538A0',
  navy: '#0C1A3E',
  orange: '#FF7A1F',
  yellow: '#FFC21A',
  crimson: '#B8123B',
  teal: '#0B6B5D',

  // 2.2 Netral
  canvas: '#E9EDF3',
  surface: '#FFFFFF',
  subtle: '#F3F5F9',
  line: '#CCD4E1',
  inputLine: '#8492AB',
  lockedFill: '#D5DCE7',
  text: '#0C1A3E',
  text2: '#47566F',
  muted: '#5F6E87',
  white: '#FFFFFF',

  // 2.3 Pendukung
  blueBg: '#E2E9FA',
  onBlue: '#C9D6FA',
  orangeBg: '#FFEBDD',
  orangeText: '#A8430A',
  yellowBg: '#FFF1C7',
  yellowText: '#7A4B00',
  crimsonBg: '#FBE6EB',
  tealBg: '#DDF1EE',
  cyan: '#0A6A84',
  violet: '#5B3A9E',
  brown: '#8A4B00',
  navy2: '#1B2C5C',

  // 2.4 Mode hemat baterai
  dark: {
    bg: '#000000',
    amber: '#FFB000',
    text: '#FFE9BF',
    text2: '#B99A5C',
    line: '#3A2C0A',
  },

  // 2.8 Peta
  map: {
    land: '#E9EDF3',
    park: '#D3E2DC',
    water: '#A9C8E8',
    building: '#DADFE8',
    road: '#FFFFFF',
    roadEdge: '#CDD5E1',
    rail: '#B9C2D0',
    label: '#4B5A73',
    labelHalo: '#F4F6FA',
    waterLabel: '#3E6C9E',
  },
} as const;

export const Fonts = {
  regular: 'Barlow_400Regular',
  semiBold: 'Barlow_600SemiBold',
  bold: 'Barlow_700Bold',
  condensedSemiBold: 'BarlowCondensed_600SemiBold',
  condensedBold: 'BarlowCondensed_700Bold',
  mono: Platform.select({ ios: 'Menlo', default: 'monospace' }) ?? 'monospace',
} as const;

export const Type = {
  mega: {
    fontFamily: Fonts.condensedBold,
    fontSize: 92,
    lineHeight: 84,
    letterSpacing: -0.5,
  },
  megaNav: {
    fontFamily: Fonts.condensedBold,
    fontSize: 104,
    lineHeight: 92,
    letterSpacing: -0.5,
  },
  disp: {
    fontFamily: Fonts.condensedBold,
    fontSize: 46,
    lineHeight: 46,
  },
  h1: {
    fontFamily: Fonts.condensedBold,
    fontSize: 32,
    lineHeight: 34,
  },
  h2: {
    fontFamily: Fonts.condensedSemiBold,
    fontSize: 24,
    lineHeight: 28,
  },
  num: {
    fontFamily: Fonts.condensedBold,
    fontSize: 26,
    lineHeight: 28,
  },
  sign: {
    fontFamily: Fonts.condensedSemiBold,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: 0.1,
  },
  title: {
    fontFamily: Fonts.semiBold,
    fontSize: 17,
    lineHeight: 22,
  },
  body: {
    fontFamily: Fonts.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  bodyB: {
    fontFamily: Fonts.semiBold,
    fontSize: 15,
    lineHeight: 22,
  },
  sm: {
    fontFamily: Fonts.regular,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.05,
  },
  smB: {
    fontFamily: Fonts.semiBold,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.05,
  },
  btn: {
    fontFamily: Fonts.bold,
    fontSize: 17,
    lineHeight: 22,
  },
  tab: {
    fontFamily: Fonts.semiBold,
    fontSize: 12,
    lineHeight: 14,
  },
  mono: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    lineHeight: 18,
  },
  monoL: {
    fontFamily: Fonts.mono,
    fontSize: 17,
    lineHeight: 24,
  },
} as const;

export const Layout = {
  screenMargin: 12,
  formMargin: 16,
  boardMargin: 20,
  avatarRadius: 4,
  controlRadius: 6,
  tileRadius: 8,
  boardRadius: 10,
  boardPadding: 5,
  boardInnerRadius: 6,
  boardInnerPadding: 16,
  buttonHeight: 52,
  buttonSmallHeight: 44,
  inputHeight: 48,
  rowHeight: 72,
  headerHeight: 56,
  tabBarHeight: 58,
  sectionGap: 16,
  cardGap: 8,
  touchMin: 44,
} as const;

export const Shadow = {
  floating: {
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 20,
    elevation: 6,
  },
  pin: {
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 4,
  },
} as const;

export type CategoryKey = 'ungsi' | 'air' | 'medis' | 'toilet' | 'cas' | 'bahaya';

export const CategoryMeta: Record<
  CategoryKey,
  {
    label: string;
    shortLabel: string;
    plateColor: string;
    iconColor: string;
  }
> = {
  ungsi: {
    label: 'Pengungsian',
    shortLabel: 'Ungsi',
    plateColor: Colors.blue,
    iconColor: Colors.white,
  },
  air: {
    label: 'Air & dapur',
    shortLabel: 'Air',
    plateColor: Colors.cyan,
    iconColor: Colors.white,
  },
  medis: {
    label: 'Medis',
    shortLabel: 'Medis',
    plateColor: Colors.crimson,
    iconColor: Colors.white,
  },
  toilet: {
    label: 'Toilet',
    shortLabel: 'Toilet',
    plateColor: Colors.violet,
    iconColor: Colors.white,
  },
  cas: {
    label: 'Titik cas',
    shortLabel: 'Cas',
    plateColor: Colors.brown,
    iconColor: Colors.white,
  },
  bahaya: {
    label: 'Zona bahaya',
    shortLabel: 'Bahaya',
    plateColor: Colors.yellow,
    iconColor: Colors.navy,
  },
};

export type StatusKey = 'ada' | 'hampir' | 'penuh' | 'sah' | 'tunggu' | 'tutup';

export const StatusMeta: Record<
  StatusKey,
  {
    label: string;
    color: string;
    bgColor: string;
  }
> = {
  ada: {
    label: 'Tersedia',
    color: Colors.teal,
    bgColor: Colors.tealBg,
  },
  hampir: {
    label: 'Hampir penuh',
    color: Colors.yellowText,
    bgColor: Colors.yellowBg,
  },
  penuh: {
    label: 'Penuh',
    color: Colors.crimson,
    bgColor: Colors.crimsonBg,
  },
  sah: {
    label: 'Tanda tangan sah',
    color: Colors.blue,
    bgColor: Colors.blueBg,
  },
  tunggu: {
    label: 'Menunggu',
    color: Colors.text2,
    bgColor: Colors.subtle,
  },
  tutup: {
    label: 'Segera hadir',
    color: Colors.muted,
    bgColor: Colors.subtle,
  },
};
