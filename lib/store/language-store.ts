import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { type Locale, translations, isRTL, type TranslationKey } from '@/lib/i18n/translations'

interface LanguageState {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: TranslationKey
  isRTL: boolean
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      locale: 'en',
      t: translations.en,
      isRTL: false,
      setLocale: (locale: Locale) =>
        set({
          locale,
          t: translations[locale],
          isRTL: isRTL(locale),
        }),
    }),
    {
      name: 'ivy-cyrene-language',
    }
  )
)
