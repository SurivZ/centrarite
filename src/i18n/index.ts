import es from './es.json'
import en from './en.json'

const translations = { es, en }

export type Language = keyof typeof translations

export function t(lang: Language, key: keyof typeof es): string {
    return translations[lang][key] ?? key
}