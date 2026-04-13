"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Volume2, Sparkles, CheckCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { YANDEX_MEDIA } from '@/lib/yandex-media';
import styles from './lesson.module.css';

// Mock DB for demonstration
const MOCK_DB: Record<string, { title: string; content: string[]; mediaId: string }> = {
  '1': {
    title: 'Основы Математики',
    content: [
      'Математика – это наука о структурах, порядках и отношениях, которая исторически сложилась на основе операций подсчета, измерения и описания форм реальных объектов.',
      'Одно из важнейших действий в математике — это сложение. Когда мы складываем объекты вместе, мы получаем сумму.',
    ],
    mediaId: 'math-apple-1'
  }
};

export default function LessonPage({ params }: { params: { id: string } }) {
  const [isSimplifying, setIsSimplifying] = useState(false);
  const [content, setContent] = useState<string[]>([]);
  const [lesson, setLesson] = useState(MOCK_DB[params.id]);

  useEffect(() => {
    if (lesson) {
      setContent(lesson.content);
    }
  }, [lesson]);

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const msg = new SpeechSynthesisUtterance(text);
      msg.lang = 'ru-RU';
      window.speechSynthesis.speak(msg);
    }
  };

  const simplifyText = async () => {
    setIsSimplifying(true);
    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texts: content }),
      });
      const data = await response.json();
      if (data.simplifiedTexts) {
        setContent(data.simplifiedTexts);
      }
    } catch (e) {
      alert('Ошибка при упрощении текста. Проверьте настройки API.');
    } finally {
      setIsSimplifying(false);
    }
  };

  if (!lesson) return <div className="container"><p>Урок не найден.</p></div>;

  const media = YANDEX_MEDIA[lesson.mediaId];

  return (
    <main className="container">
      <Link href="/lessons" className={styles.backLink} aria-label="Вернуться к списку уроков">
        <ArrowLeft size={24} /> Назад
      </Link>

      <header className={styles.header}>
        <h1 className="title" tabIndex={0} onFocus={() => speak(lesson.title)}>{lesson.title}</h1>
        <button 
          className="btn" 
          onClick={simplifyText}
          disabled={isSimplifying}
          aria-label="Упростить текст с помощью ИИ"
        >
          <Sparkles /> {isSimplifying ? 'Упрощаем...' : 'Объяснить проще'}
        </button>
      </header>

      <div className={styles.content}>
        {media?.url && (
           <div className={styles.mediaZone}>
              <div className={styles.imageWrapper}>
                <Image src={media.url} alt={media.altText} fill className={styles.image} />
              </div>
              <div className={styles.altTextZone}>
                 <p>{media.altText}</p>
                 <button className="btn-icon" onClick={() => speak(media.altText)} aria-label="Озвучить описание картинки">
                    <Volume2 size={24} />
                 </button>
              </div>
           </div>
        )}

        <div className={styles.textZone}>
          {content.map((paragraph, idx) => (
            <div key={idx} className={styles.paragraphBlock}>
              <p tabIndex={0} onFocus={() => speak(paragraph)}>{paragraph}</p>
              <button 
                className="btn-icon" 
                onClick={() => speak(paragraph)}
                aria-label="Озвучить абзац"
              >
                <Volume2 size={24} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.interactiveZone}>
        <h2>Проверка знаний</h2>
        <p>Ты понял, о чем мы сейчас говорили?</p>
        <button className="btn" onClick={() => {
          speak('Молодец! Урок завершен.');
          // Would update DB API here
        }}>
          <CheckCircle /> Да, я понял!
        </button>
      </div>
    </main>
  );
}
