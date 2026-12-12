export const colors = {
  navy: '#1B2431',
  textSecondary: '#5B6069',
  textOnNavy: '#C5CAD1',
  textOnNavySoft: '#A2A5AB',
  canvas: '#F6F4F1',
  surface: '#FFFFFF',
  tint: '#FFF4EB',
  orange: '#F16813',
  orangePress: '#D45C11',
  searchField: '#2A3646',
  searchBorder: '#8E949C',
  border: '#8F8B87',
  borderLight: '#D6D1CB',
  line: '#E4DFD8',
  error: '#B42318',
  errorBg: '#FDECEA',
  disabledBg: '#E7E2DC',
  disabledText: '#8F8B87',
  bannerOnNavy: '#243044',
  scrim: 'rgba(27, 36, 49, 0.45)',
  onOrangeMuted: 'rgba(255, 255, 255, 0.82)',
  imageBackdrop: '#F3F1EE',
} as const;

export const space = {
  x4: 4,
  x8: 8,
  x12: 12,
  x16: 16,
  x24: 24,
  x32: 32,
} as const;

export const radius = {
  headerChip: 10,
  control: 12,
  card: 16,
  sheet: 20,
  carRow: 14,
  toast: 14,
} as const;

export const motion = {
  snapMs: 200,
  headerDeadZonePx: 8,
  catalogDelayMs: 300,
  shimmerMs: 1500,
  toastMs: 3000,
} as const;

// The design scale uses 650. React Native font weights are hundred steps, so 650 is stored as 600.
export const type = {
  screenTitle: { fontSize: 20, fontWeight: '600', lineHeight: 28 },
  sectionTitle: { fontSize: 18, fontWeight: '600', lineHeight: 26 },
  cardTitle: { fontSize: 15, fontWeight: '600', lineHeight: 21 },
  productSheetTitle: { fontSize: 16, fontWeight: '700', lineHeight: 22 },
  body: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
  caption: { fontSize: 13, fontWeight: '400', lineHeight: 18 },
  fieldLabel: { fontSize: 12, fontWeight: '400', lineHeight: 16 },
  button: { fontSize: 16, fontWeight: '700', lineHeight: 22 },
  price: { fontSize: 16, fontWeight: '500', lineHeight: 22 },
} as const;
