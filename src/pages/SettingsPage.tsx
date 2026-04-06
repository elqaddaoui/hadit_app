import React from 'react'
import {
  Type,
  Moon,
  Sun,
  Eye,
  Info,
  ExternalLink,
  Github,
} from 'lucide-react'
import { useSettingsStore } from '../store/settingsStore'
import { FONT_SIZES } from '../utils/constants'
import { OrnamentSeparator } from '../components/common/Ornament'

const SettingsPage: React.FC = () => {
  const {
    fontSize,
    darkMode,
    showDiacritics,
    setFontSize,
    toggleDarkMode,
    toggleDiacritics,
  } = useSettingsStore()

  return (
    <div className="page-container">
      <h1 className="text-xl font-bold text-surface-900 dark:text-white mb-6">
        الإعدادات
      </h1>

      {/* Font Size */}
      <section className="card p-5 mb-4">
        <h3 className="text-sm font-bold text-surface-800 dark:text-gray-200 mb-4 flex items-center gap-2">
          <Type className="w-4 h-4 text-primary-600" />
          حجم الخط
        </h3>
        <div className="grid grid-cols-4 gap-2">
          {FONT_SIZES.map((size) => (
            <button
              key={size.id}
              onClick={() => setFontSize(size.id)}
              className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all
                ${
                  fontSize === size.id
                    ? 'bg-primary-700 text-white shadow-md'
                    : 'bg-surface-50 text-surface-600 hover:bg-surface-100 border border-surface-200'
                }`}
            >
              {size.label}
            </button>
          ))}
        </div>

        {/* Preview */}
        <div className="mt-4 p-4 bg-surface-50 dark:bg-gray-800 rounded-xl">
          <p className="text-[10px] text-surface-400 mb-2">معاينة:</p>
          <p className="hadith-text text-surface-800 dark:text-gray-200">
            إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ
          </p>
        </div>
      </section>

      {/* Dark Mode */}
      <section className="card p-5 mb-4">
        <button
          onClick={toggleDarkMode}
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            {darkMode ? (
              <Moon className="w-4 h-4 text-indigo-500" />
            ) : (
              <Sun className="w-4 h-4 text-amber-500" />
            )}
            <div className="text-right">
              <h3 className="text-sm font-bold text-surface-800 dark:text-gray-200">
                الوضع الليلي
              </h3>
              <p className="text-[10px] text-surface-400 mt-0.5">
                {darkMode ? 'مفعّل' : 'معطّل'}
              </p>
            </div>
          </div>
          <div
            className={`w-11 h-6 rounded-full transition-colors relative ${
              darkMode ? 'bg-primary-700' : 'bg-surface-300'
            }`}
          >
            <div
              className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${
                darkMode ? 'right-0.5' : 'right-[22px]'
              }`}
            />
          </div>
        </button>
      </section>

      {/* Diacritics */}
      <section className="card p-5 mb-4">
        <button
          onClick={toggleDiacritics}
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <Eye className="w-4 h-4 text-blue-500" />
            <div className="text-right">
              <h3 className="text-sm font-bold text-surface-800 dark:text-gray-200">
                التشكيل
              </h3>
              <p className="text-[10px] text-surface-400 mt-0.5">
                {showDiacritics
                  ? 'عرض النص مع التشكيل'
                  : 'عرض النص بدون تشكيل'}
              </p>
            </div>
          </div>
          <div
            className={`w-11 h-6 rounded-full transition-colors relative ${
              showDiacritics ? 'bg-primary-700' : 'bg-surface-300'
            }`}
          >
            <div
              className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${
                showDiacritics ? 'right-0.5' : 'right-[22px]'
              }`}
            />
          </div>
        </button>
      </section>

      <OrnamentSeparator />

      {/* About */}
      <section className="card p-5 mb-4">
        <h3 className="text-sm font-bold text-surface-800 dark:text-gray-200 mb-4 flex items-center gap-2">
          <Info className="w-4 h-4 text-primary-600" />
          حول التطبيق
        </h3>
        <div className="text-xs text-surface-500 space-y-3 leading-relaxed">
          <p>
            <strong className="text-surface-700">جامع الكتب التسعة</strong> —
            موسوعة شاملة لكتب الحديث النبوي التسعة المعتمدة عند أهل السنة والجماعة.
          </p>
          <p>
            يعتمد التطبيق على واجهات برمجية موثوقة لاسترجاع النصوص والبيانات،
            ولا يحتوي على أي محتوى مكتوب يدويًا أو ملفق.
          </p>
        </div>
      </section>

      {/* Data Sources */}
      <section className="card p-5 mb-4">
        <h3 className="text-sm font-bold text-surface-800 dark:text-gray-200 mb-4">
          مصادر البيانات
        </h3>
        <div className="space-y-3">
          <SourceItem
            name="Hadith API (fawazahmed0)"
            description="المصدر الرئيسي - ٧ كتب متاحة"
            url="https://github.com/fawazahmed0/hadith-api"
            status="active"
          />
          <SourceItem
            name="Sunnah.com API"
            description="مصدر ثانوي - يتطلب مفتاح API"
            url="https://sunnah.com/developers"
            status="pending"
          />
          <SourceItem
            name="HadeethEnc API"
            description="شرح الأحاديث المبسط"
            url="https://hadeethenc.com"
            status="pending"
          />
          <SourceItem
            name="جامع شروح السنة"
            description="شروح تفصيلية للأحاديث"
            url="https://hadithportal.com"
            status="pending"
          />
        </div>
      </section>

      {/* Version */}
      <div className="text-center py-4">
        <p className="text-[10px] text-surface-300">
          الإصدار ١.٠.٠ — بُني بإتقان لخدمة السنة النبوية
        </p>
      </div>
    </div>
  )
}

const SourceItem: React.FC<{
  name: string
  description: string
  url: string
  status: 'active' | 'pending'
}> = ({ name, description, url, status }) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-3 p-3 rounded-xl bg-surface-50 dark:bg-gray-800 hover:bg-surface-100 transition-colors"
  >
    <div
      className={`w-2 h-2 rounded-full flex-shrink-0 ${
        status === 'active' ? 'bg-green-500' : 'bg-amber-400'
      }`}
    />
    <div className="flex-1 min-w-0">
      <p className="text-xs font-semibold text-surface-700 dark:text-gray-300">
        {name}
      </p>
      <p className="text-[10px] text-surface-400">{description}</p>
    </div>
    <ExternalLink className="w-3.5 h-3.5 text-surface-400 flex-shrink-0" />
  </a>
)

export default SettingsPage
