"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'normal' | 'high-contrast' | 'yellow-on-blue';
type FontFamily = 'normal' | 'dyslexic';

interface ThemeContextProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  font: FontFamily;
  setFont: (font: FontFamily) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
}

const ThemeContext = createContext<ThemeContextProps>({
  theme: 'normal',
  setTheme: () => {},
  font: 'normal',
  setFont: () => {},
  fontSize: 16,
  setFontSize: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('normal');
  const [font, setFont] = useState<FontFamily>('normal');
  const [fontSize, setFontSize] = useState<number>(16);
  const [mounted, setMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('app-theme') as Theme;
    const savedFont = localStorage.getItem('app-font') as FontFamily;
    const savedFontSize = parseInt(localStorage.getItem('app-font-size') || '16', 10);

    if (savedTheme) setTheme(savedTheme);
    if (savedFont) setFont(savedFont);
    if (savedFontSize) setFontSize(savedFontSize);
    setMounted(true);
  }, []);

  // Update body attributes and localStorage when settings change
  useEffect(() => {
    if (!mounted) return;

    if (theme === 'normal') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', theme);
    }

    if (font === 'normal') {
      document.documentElement.removeAttribute('data-font');
    } else {
      document.documentElement.setAttribute('data-font', font);
    }

    document.documentElement.style.setProperty('--font-size-base', `${fontSize}px`);

    localStorage.setItem('app-theme', theme);
    localStorage.setItem('app-font', font);
    localStorage.setItem('app-font-size', fontSize.toString());
  }, [theme, font, fontSize, mounted]);

  // Avoid hydration mismatch by not rendering anything until client side logic picks up
  if (!mounted) {
    return <div style={{visibility: 'hidden'}}>{children}</div>; 
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, font, setFont, fontSize, setFontSize }}>
      {children}
    </ThemeContext.Provider>
  );
};
