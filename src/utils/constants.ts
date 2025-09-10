// API endpoints
export const API_ENDPOINTS = {
  RECOMMENDATIONS: '/recommendations',
  CARDS: '/cards',
  META: '/meta'
} as const

// Form constants
export const FORM_STEPS = {
  PATTERN: 'pattern',
  PREFERENCE: 'preference',
  SUMMARY: 'summary'
} as const

export const MAX_ANNUAL_FEE_OPTIONS = [
  { value: 0, label: '무료' },
  { value: 10000, label: '1만원 이하' },
  { value: 30000, label: '3만원 이하' },
  { value: 50000, label: '5만원 이하' },
  { value: 100000, label: '10만원 이하' },
  { value: 1000000, label: '제한 없음' }
]

export const RIDES_PER_WEEK_OPTIONS = [
  { value: 2, label: '주 1-2회' },
  { value: 5, label: '주 3-5회' },
  { value: 10, label: '주 6-10회' },
  { value: 15, label: '주 11-15회' },
  { value: 20, label: '주 16-20회' },
  { value: 30, label: '주 21회 이상' }
]

// UI constants
export const MOBILE_BREAKPOINT = 768
export const TABLET_BREAKPOINT = 1024

// Chart colors
export const CHART_COLORS = {
  primary: '#3b82f6',
  secondary: '#10b981',
  accent: '#f59e0b',
  danger: '#ef4444',
  gray: '#6b7280'
} as const

// Local storage keys
export const STORAGE_KEYS = {
  RECOMMENDATION_FORM: 'recommendation_form_data',
  USER_PREFERENCES: 'user_preferences'
} as const