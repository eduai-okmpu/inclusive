"use client";

import { useTheme } from '@/components/ThemeProvider';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import styles from './profile.module.css';

export default function ProfilePage() {
  const { theme, setTheme, font, setFont, fontSize, setFontSize } = useTheme();

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const msg = new SpeechSynthesisUtterance(text);
      msg.lang = 'ru-RU';
      window.speechSynthesis.speak(msg);
    }
  };

  const saveSettings = async () => {
    // Simulated DB post
    try {
      await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme, font, fontSize }),
      });
      speak('Настройки успешно сохранены в профиль!');
    } catch {
      speak('Ошибка сохранения. Настройки сохранены только локально.');
    }
  };

  return (
    <main className="container">
      <Link href="/lessons" className={styles.backLink}>
        <ArrowLeft size={24} /> Назад
      </Link>

      <h1 className="title" tabIndex={0} onFocus={() => speak('Настройки доступности')}>
        Настройки доступности
      </h1>

      <div className={styles.settingsGrid}>
        
        {/* Font Size Setter */}
        <div className={styles.settingCard}>
          <h2>Размер текста: {fontSize}px</h2>
          <input 
            type="range" 
            min="16" 
            max="32" 
            step="2" 
            value={fontSize} 
            onChange={(e) => setFontSize(parseInt(e.target.value))}
            className={styles.slider}
            aria-label={`Выбрать размер текста. Текущий ${fontSize} пикселей`}
          />
        </div>

        {/* Font Family */}
        <div className={styles.settingCard}>
          <h2>Шрифт</h2>
          <div className={styles.buttonGroup}>
            <button 
              className={`btn ${font === 'normal' ? styles.active : ''}`}
              onClick={() => setFont('normal')}
              aria-pressed={font === 'normal'}
            >
              Обычный
            </button>
            <button 
              className={`btn ${font === 'dyslexic' ? styles.active : ''}`}
              onClick={() => setFont('dyslexic')}
              aria-pressed={font === 'dyslexic'}
            >
              Для дислексии (OpenDyslexic)
            </button>
          </div>
        </div>

        {/* Color Theme */}
        <div className={styles.settingCard}>
          <h2>Цветовая схема</h2>
          <div className={styles.buttonGroup}>
            <button 
              className={`btn ${theme === 'normal' ? styles.active : ''}`}
              onClick={() => setTheme('normal')}
              aria-pressed={theme === 'normal'}
            >
              Черным по белому
            </button>
            <button 
              className={`btn ${theme === 'high-contrast' ? styles.active : ''}`}
              onClick={() => setTheme('high-contrast')}
              aria-pressed={theme === 'high-contrast'}
            >
              Желтым по черному
            </button>
            <button 
              className={`btn ${theme === 'yellow-on-blue' ? styles.active : ''}`}
              onClick={() => setTheme('yellow-on-blue')}
              aria-pressed={theme === 'yellow-on-blue'}
            >
              Желтым по синему
            </button>
          </div>
        </div>

      </div>

      <div className={styles.actionZone}>
        <button className="btn" onClick={saveSettings}>
          <Save /> Сохранить в облако
        </button>
      </div>

    </main>
  );
}
