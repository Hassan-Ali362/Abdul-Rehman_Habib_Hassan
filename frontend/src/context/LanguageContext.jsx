import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'english');

  const toggleLanguage = () => {
    const newLang = language === 'english' ? 'urdu' : 'english';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const t = (englishText, urduText) => {
    return language === 'urdu' ? urduText : englishText;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
