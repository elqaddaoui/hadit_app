import { API_CONFIG, fetchWithTimeout } from './config'
import type {
  Hadith,
  HadithSection,
  FawazEditionResponse,
  HadeethEncCategory,
  HadeethEncDetail,
} from './types'
import { getBookConfig } from '../utils/constants'

// ==========================================
// Book Metadata Cache
// ==========================================

const bookMetadataCache = new Map<
  string,
  {
    sections: Record<string, string>
    sectionDetails: Record<
      string,
      {
        hadithnumber_first: number
        hadithnumber_last: number
        arabicnumber_first: number
        arabicnumber_last: number
      }
    >
  }
>()

// ==========================================
// Primary API: fawazahmed0/hadith-api
// ==========================================

/** Fetch full book data and cache metadata */
async function fetchBookEdition(edition: string): Promise<FawazEditionResponse> {
  const url = API_CONFIG.fawaz.editionsUrl(edition)
  const res = await fetchWithTimeout(url)
  if (!res.ok) throw new Error(`فشل في تحميل بيانات الكتاب: ${res.status}`)
  return res.json()
}

/** Get section list for a book */
export async function getBookSections(bookId: string): Promise<HadithSection[]> {
  const config = getBookConfig(bookId)
  if (!config || !config.apiEdition) {
    throw new Error('هذا الكتاب غير متوفر حالياً عبر الواجهة البرمجية المجانية')
  }

  // Check cache
  let metadata = bookMetadataCache.get(bookId)

  if (!metadata) {
    const data = await fetchBookEdition(config.apiEdition)
    metadata = {
      sections: data.metadata.section,
      sectionDetails: data.metadata.section_detail,
    }
    bookMetadataCache.set(bookId, metadata)
  }

  const sections: HadithSection[] = Object.entries(metadata.sections).map(
    ([num, name]) => {
      const detail = metadata!.sectionDetails[num]
      return {
        number: num,
        name,
        hadithCount: detail
          ? detail.hadithnumber_last - detail.hadithnumber_first + 1
          : 0,
        hadithRange: detail
          ? { first: detail.hadithnumber_first, last: detail.hadithnumber_last }
          : { first: 0, last: 0 },
      }
    }
  )

  return sections.sort((a, b) => parseInt(a.number) - parseInt(b.number))
}

/** Get hadiths for a specific section */
export async function getSectionHadiths(
  bookId: string,
  sectionNumber: number
): Promise<Hadith[]> {
  const config = getBookConfig(bookId)
  if (!config || !config.apiEdition) {
    throw new Error('هذا الكتاب غير متوفر حالياً عبر الواجهة البرمجية المجانية')
  }

  const url = API_CONFIG.fawaz.sectionUrl(config.apiEdition, sectionNumber)
  const res = await fetchWithTimeout(url)
  if (!res.ok) throw new Error(`فشل في تحميل أحاديث القسم: ${res.status}`)
  const data: FawazEditionResponse = await res.json()

  return data.hadiths.map((h) => ({
    id: h.hadithnumber,
    hadithNumber: h.hadithnumber,
    arabicNumber: h.arabicnumber,
    text: h.text,
    bookId,
    sectionNumber,
    grades: h.grades.map((g) => ({ scholar: g.name, grade: g.grade })),
    reference: h.reference,
  }))
}

/** Get a single hadith by number */
export async function getHadithByNumber(
  bookId: string,
  hadithNumber: number
): Promise<Hadith> {
  const config = getBookConfig(bookId)
  if (!config || !config.apiEdition) {
    throw new Error('هذا الكتاب غير متوفر حالياً عبر الواجهة البرمجية المجانية')
  }

  const url = API_CONFIG.fawaz.hadithUrl(config.apiEdition, hadithNumber)
  const res = await fetchWithTimeout(url)
  if (!res.ok) throw new Error(`فشل في تحميل الحديث: ${res.status}`)
  const data: FawazEditionResponse = await res.json()

  const h = data.hadiths[0]
  if (!h) throw new Error('لم يتم العثور على الحديث')

  // Determine section number from metadata
  let sectionNum = 0
  if (data.metadata.section_detail) {
    for (const [secNum, detail] of Object.entries(data.metadata.section_detail)) {
      if (
        hadithNumber >= detail.hadithnumber_first &&
        hadithNumber <= detail.hadithnumber_last
      ) {
        sectionNum = parseInt(secNum)
        break
      }
    }
  }

  return {
    id: h.hadithnumber,
    hadithNumber: h.hadithnumber,
    arabicNumber: h.arabicnumber,
    text: h.text,
    bookId,
    sectionNumber: sectionNum,
    grades: h.grades.map((g) => ({ scholar: g.name, grade: g.grade })),
    reference: h.reference,
  }
}

// ==========================================
// Search (local text matching)
// ==========================================

export async function searchHadiths(
  bookId: string,
  query: string,
  sectionNumber?: number
): Promise<Hadith[]> {
  const config = getBookConfig(bookId)
  if (!config || !config.apiEdition) {
    return []
  }

  let hadiths: Hadith[] = []

  if (sectionNumber) {
    hadiths = await getSectionHadiths(bookId, sectionNumber)
  } else {
    // Fetch full book for search - use without diacritics for matching
    const url = API_CONFIG.fawaz.editionsUrl(config.apiEdition)
    const res = await fetchWithTimeout(url, {}, 30000)
    if (!res.ok) return []
    const data: FawazEditionResponse = await res.json()
    hadiths = data.hadiths.map((h) => ({
      id: h.hadithnumber,
      hadithNumber: h.hadithnumber,
      arabicNumber: h.arabicnumber,
      text: h.text,
      bookId,
      sectionNumber: 0,
      grades: h.grades.map((g) => ({ scholar: g.name, grade: g.grade })),
      reference: h.reference,
    }))
  }

  // Normalize search: remove diacritics for matching
  const normalizedQuery = removeDiacritics(query.trim())
  return hadiths.filter((h) =>
    removeDiacritics(h.text).includes(normalizedQuery)
  )
}

function removeDiacritics(text: string): string {
  return text.replace(/[\u064B-\u065F\u0670]/g, '')
}

// ==========================================
// HadeethEnc: Sharh / Explanations
// ==========================================

export async function getHadeethEncCategories(): Promise<HadeethEncCategory[]> {
  const url = `${API_CONFIG.hadeethEnc.baseUrl}/categories/roots/?language=ar`
  try {
    const res = await fetchWithTimeout(url)
    if (!res.ok) return []
    return res.json()
  } catch {
    return []
  }
}

export async function getHadeethEncDetail(
  hadithId: string
): Promise<HadeethEncDetail | null> {
  const url = `${API_CONFIG.hadeethEnc.baseUrl}/hadeeths/one/?language=ar&id=${hadithId}`
  try {
    const res = await fetchWithTimeout(url)
    if (!res.ok) return null
    return res.json()
  } catch {
    return null
  }
}

// ==========================================
// Grade helpers
// ==========================================

export function getGradeType(grade: string): 'sahih' | 'hasan' | 'daif' | 'default' {
  const lower = grade.toLowerCase()
  const normalized = removeDiacritics(grade)

  if (
    lower.includes('sahih') ||
    lower.includes('صحيح') ||
    normalized.includes('صحيح')
  ) {
    return 'sahih'
  }
  if (
    lower.includes('hasan') ||
    lower.includes('حسن') ||
    normalized.includes('حسن')
  ) {
    return 'hasan'
  }
  if (
    lower.includes('da') ||
    lower.includes('ضعيف') ||
    lower.includes('munkar') ||
    lower.includes('منكر') ||
    normalized.includes('ضعيف')
  ) {
    return 'daif'
  }
  return 'default'
}

export function getGradeLabel(grade: string): string {
  const type = getGradeType(grade)
  switch (type) {
    case 'sahih':
      return 'صحيح'
    case 'hasan':
      return 'حسن'
    case 'daif':
      return 'ضعيف'
    default:
      return grade
  }
}
