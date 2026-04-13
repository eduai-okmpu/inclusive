"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mic, Search, CheckCircle } from 'lucide-react';
import { YANDEX_MEDIA } from '@/lib/yandex-media';
import styles from './lessons.module.css';

// Mock data list just for scaffolding.
// In a real scenario, this would come from Vercel Postgres `content` table.
const MOCK_LESSONS = [
  { id: '1', title: 'Основы Математики', subject: 'math', mediaId: 'math-apple-1', completed: true },
  { id: '2', title: 'Сложение', subject: 'math', mediaId: 'math-apple-2', completed: false },
];

export default function LessonsPage() {
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

  const listen = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'ru-RU';
      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setQuery(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      recognition.start();
    } else {
      alert('Ваш браузер не поддерживает голосовой ввод');
    }
  };

  const filteredLessons = MOCK_LESSONS.filter(l => 
    l.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="container">
      <header className={styles.header}>
        <h1 className="title">Доступные уроки</h1>
        <div className={styles.searchBar}>
          <Search size={24} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Поиск уроков..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={styles.searchInput}
            aria-label="Поиск уроков"
          />
          <button 
            type="button" 
            className={`${styles.micButton} ${isListening ? styles.listening : ''}`}
            onClick={listen}
            aria-label="Голосовой поиск"
            title="Голосовой поиск"
          >
            <Mic size={24} />
          </button>
        </div>
      </header>

      <div className={styles.grid}>
        {filteredLessons.map(lesson => {
          const media = YANDEX_MEDIA[lesson.mediaId];
          return (
            <Link href={`/lessons/${lesson.id}`} key={lesson.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                {media?.url ? (
                  <Image src={media.url} alt={media.altText || lesson.title} fill className={styles.image} />
                ) : (
                  <div className={styles.placeholderImage}>Нет превью</div>
                )}
                {lesson.completed && (
                  <div className={styles.completedBadge} aria-label="Урок пройден">
                    <CheckCircle size={32} />
                  </div>
                )}
              </div>
              <div className={styles.cardContent}>
                <h2>{lesson.title}</h2>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
