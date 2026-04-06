export interface BookConfig {
  id: string
  slug: string
  arabicName: string
  author: string
  authorFull: string
  hadithCount: number
  description: string
  icon: string
  color: string
  bgColor: string
  apiEdition: string // fawazahmed0 edition name
  sunnahSlug: string // sunnah.com collection slug
  hadithApiSlug: string // hadithapi.com slug
  available: boolean
  sharhBook?: string // Name of the main sharh book
}

export const BOOKS_CONFIG: BookConfig[] = [
  {
    id: 'bukhari',
    slug: 'bukhari',
    arabicName: 'صحيح البخاري',
    author: 'الإمام البخاري',
    authorFull: 'أبو عبد الله محمد بن إسماعيل البخاري (194-256هـ)',
    hadithCount: 7563,
    description: 'أصح كتاب بعد كتاب الله تعالى، جمعه الإمام البخاري في ستة عشر عامًا',
    icon: '📗',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50',
    apiEdition: 'ara-bukhari',
    sunnahSlug: 'bukhari',
    hadithApiSlug: 'sahih-bukhari',
    available: true,
    sharhBook: 'فتح الباري - ابن حجر العسقلاني',
  },
  {
    id: 'muslim',
    slug: 'muslim',
    arabicName: 'صحيح مسلم',
    author: 'الإمام مسلم',
    authorFull: 'أبو الحسين مسلم بن الحجاج النيسابوري (206-261هـ)',
    hadithCount: 5362,
    description: 'ثاني أصح كتب الحديث، اشترط فيه صاحبه الصحة',
    icon: '📕',
    color: 'text-red-700',
    bgColor: 'bg-red-50',
    apiEdition: 'ara-muslim',
    sunnahSlug: 'muslim',
    hadithApiSlug: 'sahih-muslim',
    available: true,
    sharhBook: 'المنهاج شرح صحيح مسلم - الإمام النووي',
  },
  {
    id: 'abudawud',
    slug: 'abudawud',
    arabicName: 'سنن أبي داود',
    author: 'الإمام أبو داود',
    authorFull: 'أبو داود سليمان بن الأشعث السجستاني (202-275هـ)',
    hadithCount: 5274,
    description: 'من أهم كتب السنن، يُعنى بأحاديث الأحكام',
    icon: '📘',
    color: 'text-blue-700',
    bgColor: 'bg-blue-50',
    apiEdition: 'ara-abudawud',
    sunnahSlug: 'abudawud',
    hadithApiSlug: 'abu-dawood',
    available: true,
    sharhBook: 'عون المعبود شرح سنن أبي داود',
  },
  {
    id: 'tirmidhi',
    slug: 'tirmidhi',
    arabicName: 'جامع الترمذي',
    author: 'الإمام الترمذي',
    authorFull: 'أبو عيسى محمد بن عيسى الترمذي (209-279هـ)',
    hadithCount: 3891,
    description: 'يمتاز ببيان درجات الحديث وذكر مذاهب الفقهاء',
    icon: '📙',
    color: 'text-orange-700',
    bgColor: 'bg-orange-50',
    apiEdition: 'ara-tirmidhi',
    sunnahSlug: 'tirmidhi',
    hadithApiSlug: 'al-tirmidhi',
    available: true,
    sharhBook: 'تحفة الأحوذي - المباركفوري',
  },
  {
    id: 'nasai',
    slug: 'nasai',
    arabicName: 'سنن النسائي',
    author: 'الإمام النسائي',
    authorFull: 'أبو عبد الرحمن أحمد بن شعيب النسائي (215-303هـ)',
    hadithCount: 5662,
    description: 'أقل الكتب الستة ضعيفًا بعد الصحيحين',
    icon: '📓',
    color: 'text-purple-700',
    bgColor: 'bg-purple-50',
    apiEdition: 'ara-nasai',
    sunnahSlug: 'nasai',
    hadithApiSlug: 'sunan-nasai',
    available: true,
    sharhBook: 'ذخيرة العقبى في شرح المجتبى',
  },
  {
    id: 'ibnmajah',
    slug: 'ibnmajah',
    arabicName: 'سنن ابن ماجه',
    author: 'الإمام ابن ماجه',
    authorFull: 'أبو عبد الله محمد بن يزيد ابن ماجه القزويني (209-273هـ)',
    hadithCount: 4341,
    description: 'سادس الكتب الستة، فيه زوائد على الكتب الخمسة',
    icon: '📔',
    color: 'text-teal-700',
    bgColor: 'bg-teal-50',
    apiEdition: 'ara-ibnmajah',
    sunnahSlug: 'ibnmajah',
    hadithApiSlug: 'ibn-e-majah',
    available: true,
    sharhBook: 'السندي على سنن ابن ماجه',
  },
  {
    id: 'malik',
    slug: 'malik',
    arabicName: 'موطأ الإمام مالك',
    author: 'الإمام مالك',
    authorFull: 'أبو عبد الله مالك بن أنس الأصبحي (93-179هـ)',
    hadithCount: 1594,
    description: 'أقدم كتب الحديث المصنفة، وأول كتاب ألّف في الحديث على أبواب الفقه',
    icon: '📒',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50',
    apiEdition: 'ara-malik',
    sunnahSlug: 'malik',
    hadithApiSlug: '',
    available: true,
    sharhBook: 'التمهيد - ابن عبد البر',
  },
  {
    id: 'ahmad',
    slug: 'ahmad',
    arabicName: 'مسند الإمام أحمد',
    author: 'الإمام أحمد',
    authorFull: 'أبو عبد الله أحمد بن محمد بن حنبل (164-241هـ)',
    hadithCount: 27647,
    description: 'أكبر دواوين السنة، مرتب على مسانيد الصحابة',
    icon: '📚',
    color: 'text-indigo-700',
    bgColor: 'bg-indigo-50',
    apiEdition: '',
    sunnahSlug: 'ahmad',
    hadithApiSlug: 'musnad-ahmad',
    available: false,
    sharhBook: 'حاشية السندي على مسند أحمد',
  },
  {
    id: 'darimi',
    slug: 'darimi',
    arabicName: 'سنن الدارمي',
    author: 'الإمام الدارمي',
    authorFull: 'أبو محمد عبد الله بن عبد الرحمن الدارمي (181-255هـ)',
    hadithCount: 3367,
    description: 'من أجلّ كتب السنة، سابع الكتب التسعة',
    icon: '📖',
    color: 'text-rose-700',
    bgColor: 'bg-rose-50',
    apiEdition: '',
    sunnahSlug: 'darimi',
    hadithApiSlug: '',
    available: false,
    sharhBook: 'فتح المنان شرح سنن الدارمي',
  },
]

export const getBookConfig = (bookId: string): BookConfig | undefined => {
  return BOOKS_CONFIG.find((b) => b.id === bookId || b.slug === bookId)
}

export const FONT_SIZES = [
  { id: 'sm', label: 'صغير', class: 'font-size-sm' },
  { id: 'md', label: 'متوسط', class: '' },
  { id: 'lg', label: 'كبير', class: 'font-size-lg' },
  { id: 'xl', label: 'كبير جداً', class: 'font-size-xl' },
] as const

export type FontSizeId = (typeof FONT_SIZES)[number]['id']
