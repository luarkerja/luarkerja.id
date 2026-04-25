import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import translationEN from './locales/en/translation.json';
import translationID from './locales/id/translation.json';

const resources = {
  en: {
    translation: translationEN,
  },
  id: {
    translation: translationID,
  },
};

const savedLang = globalThis.window === undefined ? null : globalThis.window.localStorage.getItem('appLang');

i18n.use(initReactI18next).init({
  resources,
  lng: savedLang || 'id', // Default language from local storage or ID
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false, // React already safes from xss
  },
});

export default i18n;
