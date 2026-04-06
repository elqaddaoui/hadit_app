// ==========================================
// Unified Data Models (API-agnostic)
// ==========================================

export interface HadithBook {
  id: string
  name: string
  sections: Record<string, string> // sectionNumber -> sectionName
  sectionDetails: Record<
    string,
    {
      hadithNumberFirst: number
      hadithNumberLast: number
      arabicNumberFirst: number
      arabicNumberLast: number
    }
  >
  lastHadithNumber: number
}

export interface HadithSection {
  number: string
  name: string
  hadithCount: number
  hadithRange: {
    first: number
    last: number
  }
}

export interface Hadith {
  id: number
  hadithNumber: number
  arabicNumber: number
  text: string
  bookId: string
  sectionNumber: number
  grades: HadithGrade[]
  reference: {
    book: number
    hadith: number
  }
}

export interface HadithGrade {
  scholar: string
  grade: string
}

export interface HadithSharh {
  id: string
  text: string
  source: string
  scholar: string
  available: boolean
}

export interface SearchResult {
  hadith: Hadith
  bookName: string
  sectionName: string
  matchHighlight?: string
}

// ==========================================
// API Response Types (fawazahmed0/hadith-api)
// ==========================================

export interface FawazEditionResponse {
  metadata: {
    name: string
    section: Record<string, string>
    section_detail: Record<
      string,
      {
        hadithnumber_first: number
        hadithnumber_last: number
        arabicnumber_first: number
        arabicnumber_last: number
      }
    >
    last_hadithnumber?: number
  }
  hadiths: FawazHadith[]
}

export interface FawazHadith {
  hadithnumber: number
  arabicnumber: number
  text: string
  grades: { name: string; grade: string }[]
  reference: { book: number; hadith: number }
}

export interface FawazInfoResponse {
  [bookKey: string]: {
    metadata: {
      name: string
      sections: Record<string, string>
      last_hadithnumber: number
      section_details: Record<
        string,
        {
          hadithnumber_first: number
          hadithnumber_last: number
          arabicnumber_first: number
          arabicnumber_last: number
        }
      >
    }
    hadiths: {
      [hadithNumber: string]: {
        grades: { name: string; grade: string }[]
      }
    }
  }
}

// ==========================================
// HadeethEnc API Types
// ==========================================

export interface HadeethEncCategory {
  id: string
  title: string
  hadeeths_count: string
  parent_id: string | null
}

export interface HadeethEncHadith {
  id: string
  title: string
  translations: string[]
}

export interface HadeethEncDetail {
  id: string
  title: string
  hadeeth: string
  attribution: string
  grade: string
  explanation: string
  hints: string[]
  categories: string[]
  translations: Record<string, string>
}
