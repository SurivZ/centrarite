import es from './es.json'
import en from './en.json'

const translations = { es, en }

export type Language = keyof typeof translations

export function t(lang: Language, key: keyof typeof es): string {
    return translations[lang][key] ?? key
}

const routeMap: Record<string, Record<Language, string>> = {
    'home': { es: '/es/', en: '/en/' },
    'services': { es: '/es/servicios/', en: '/en/services/' },
    'development': { es: '/es/servicios/desarrollo/', en: '/en/services/development/' },
    'consulting': { es: '/es/servicios/consultoria/', en: '/en/services/consulting/' },
    'training': { es: '/es/servicios/capacitaciones/', en: '/en/services/training/' },
    'inventaurant': { es: '/es/productos/inventaurant/', en: '/en/products/inventaurant/' },
    'about': { es: '/es/nosotros/', en: '/en/about/' },
    'contact': { es: '/es/contacto/', en: '/en/contact/' },
    'privacy': { es: '/es/privacidad/', en: '/en/privacy/' },
}

export function getAlternateRoute(currentPath: string, targetLang: Language): string {
    for (const routes of Object.values(routeMap)) {
        if (Object.values(routes).includes(currentPath)) {
            return routes[targetLang]
        }
    }
    return targetLang === 'es' ? '/es/' : '/en/'
}