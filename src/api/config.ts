// ==========================================
// API Configuration
// ==========================================

export const API_CONFIG = {
  // Primary: fawazahmed0/hadith-api (free, CDN-hosted, no key needed)
  fawaz: {
    baseUrl: 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1',
    editionsUrl: (edition: string) =>
      `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${edition}.min.json`,
    sectionUrl: (edition: string, sectionNo: number) =>
      `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${edition}/sections/${sectionNo}.json`,
    hadithUrl: (edition: string, hadithNo: number) =>
      `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${edition}/${hadithNo}.json`,
    infoUrl: 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/info.json',
  },

  // Secondary: sunnah.com API (needs API key)
  sunnah: {
    baseUrl: 'https://api.sunnah.com/v1',
    apiKey: import.meta.env.VITE_SUNNAH_API_KEY || '',
  },

  // Tertiary: hadithapi.com (needs API key)
  hadithApi: {
    baseUrl: 'https://hadithapi.com/api',
    apiKey: import.meta.env.VITE_HADITH_API_KEY || '',
  },

  // Sharh/Explanation: HadeethEnc
  hadeethEnc: {
    baseUrl: 'https://hadeethenc.com/api/v1',
  },
} as const

// Helper to build fetch options with timeout and abort
export const fetchWithTimeout = async (
  url: string,
  options: RequestInit = {},
  timeoutMs = 15000
): Promise<Response> => {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    })
    return response
  } finally {
    clearTimeout(timeout)
  }
}
