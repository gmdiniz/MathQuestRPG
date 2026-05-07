export const Colors = {
  // ── Backgrounds ───────────────────────────────────────────────
  bgMain:      '#FBFAFC',  // tela padrão (levemente roxa)
  bgParchment: '#F4ECD8',  // mapa / reino
  bgCard:      '#FFFFFF',

  // ── Brand purple ──────────────────────────────────────────────
  ink:         '#2A1F3D',  // texto primário / header escuro
  purple:      '#6D4AC9',  // CTA principal, barras, fills
  purpleMid:   '#5535B5',  // gradiente escuro, hero card
  purpleLight: '#EFE9FA',  // icon box, fundo leve
  purpleBorder:'#F0EBF8',  // bordas e divisores
  purpleBar:   '#E8E2F0',  // fundo de barras de progresso
  textMuted:   '#6B5C8A',  // texto secundário
  textFaint:   '#9085A8',  // texto terciário / placeholder
  textDisabled:'#B5ACC4',  // desabilitado / inativo
  bubbleText:  '#3D2E5C',  // texto do balão de fala

  // ── Gold / streak ─────────────────────────────────────────────
  gold:        '#E8B53A',  // streak, badges, bordas douradas
  goldDark:    '#C8951B',  // gems, textos dourados escuros
  goldBg:      '#FBF1D5',  // fundo leve dourado
  goldBrown:   '#7A5A2E',  // timer text, vignet map

  // ── Feedback: correct ─────────────────────────────────────────
  green:       '#2EAB7C',  // ícone / bordas correto
  greenDark:   '#1F8A60',  // texto feedback correto
  greenBg:     '#D9F2E5',  // fundo feedback correto

  // ── Feedback: wrong ───────────────────────────────────────────
  red:         '#C64545',  // vidas, danger
  redWrong:    '#E24B4A',  // wrong answer card
  redDark:     '#A53030',  // texto feedback errado
  redBg:       '#F8E0E0',  // fundo feedback errado / timer urgente
  redLight:    '#FCEBEB',  // fundo overlay errado
} as const;

export const Spacing = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  xxl:  24,
  xxxl: 32,
} as const;

export const Radius = {
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  full: 999,
} as const;

export const Fonts = {
  display: 'Cinzel_700Bold',
  bold:    'Cinzel_700Bold',
  regular: 'Cinzel_400Regular',
} as const;

export const FontSize = {
  xs:      10,
  sm:      11,
  md:      13,
  base:    15,
  lg:      18,
  xl:      22,
  xxl:     28,
  display: 36,
} as const;
