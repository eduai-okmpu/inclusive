"use client";

import { useTheme } from '@/components/ThemeProvider';
import { useRouter } from 'next/navigation';
import { Eye, BookOpen, User } from 'lucide-react';
import styles from './page.module.css';

export default function HomePage() {
  const { setTheme, setFont } = useTheme();
  const router = useRouter();

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const msg = new SpeechSynthesisUtterance(text);
      msg.lang = 'ru-RU';
      window.speechSynthesis.speak(msg);
    }
  };

  const handleSelectMode = (mode: 'normal' | 'vision' | 'reading') => {
    if (mode === 'vision') {
      setTheme('high-contrast');
      setFont('normal');
    } else if (mode === 'reading') {
      setTheme('normal');
      setFont('dyslexic');
    } else {
      setTheme('normal');
      setFont('normal');
    }

    router.push('/lessons');
  };

  return (
    <main className="container" style={{ textAlign: 'center', paddingTop: '10vh' }}>
      <h1 className="title" tabIndex={0} onFocus={() => speak('Добро пожаловать. Выберите режим.')}>
        Как вам удобнее учиться?
      </h1>
      
      <div className={styles.grid}>
        <button 
          className={styles.modeCard}
          onClick={() => handleSelectMode('vision')}
          onMouseEnter={() => speak('Мне трудно видеть. Режим высокой контрастности.')}
          onFocus={() => speak('Мне трудно видеть. Режим высокой контрастности.')}
          aria-label="Режим для слабовидящих"
        >
          <Eye size={64} className={styles.icon} />
          <h2>Мне трудно видеть</h2>
        </button>

        <button 
          className={styles.modeCard}
          onClick={() => handleSelectMode('reading')}
          onMouseEnter={() => speak('Мне трудно читать. Специальный шрифт для дислексии.')}
          onFocus={() => speak('Мне трудно читать. Специальный шрифт для дислексии.')}
          aria-label="Режим для помощи в чтении"
        >
          <BookOpen size={64} className={styles.icon} />
          <h2>Мне трудно читать</h2>
        </button>

        <button 
          className={styles.modeCard}
          onClick={() => handleSelectMode('normal')}
          onMouseEnter={() => speak('Обычный режим.')}
          onFocus={() => speak('Обычный режим.')}
          aria-label="Обычный режим"
        >
          <User size={64} className={styles.icon} />
          <h2>Обычный режим</h2>
        </button>
      </div>
    </main>
  );
}
