"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Trophy } from 'lucide-react';
import { useEffect } from 'react';
import { YANDEX_MEDIA } from '@/lib/yandex-media';
import styles from './progress.module.css';

// Mock progress data
const COMPLETED_LESSONS = 5;

export default function ProgressPage() {
  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const msg = new SpeechSynthesisUtterance(text);
      msg.lang = 'ru-RU';
      window.speechSynthesis.speak(msg);
    }
  };

  useEffect(() => {
    // Announce progress on mount
    const timer = setTimeout(() => {
      speak(`Молодец! Ты прошел уже ${COMPLETED_LESSONS} уроков! Твоя награда: Золотая звезда.`);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const stickerMedia = YANDEX_MEDIA['sticker-star'];

  return (
    <main className="container text-center">
      <Link href="/lessons" className={styles.backLink}>
        <ArrowLeft size={24} /> Назад
      </Link>

      <h1 className="title" style={{ marginTop: '2rem' }}>Твои достижения</h1>
      <p className={styles.subtitle}>
        Ты завершил <strong>{COMPLETED_LESSONS}</strong> заданий. Так держать!
      </p>

      <div className={styles.treeArea}>
        <div className={styles.treeTrunk}>
           {/* Visual representation of a tree for motivation */}
           <Trophy size={100} className={styles.trophyIcon} />
        </div>
        
        <div className={styles.stickersArea}>
          <h2>Коллекция наклеек</h2>
          <div className={styles.stickerGrid}>
            {stickerMedia?.url ? (
              <div className={styles.sticker}>
                 <Image src={stickerMedia.url} alt={stickerMedia.altText} width={150} height={150} />
              </div>
            ) : (
              <div className={styles.stickerFallback}>
                🌟 Золотая Звезда
              </div>
            )}
            
            {/* Empty slots for future stickers */}
            <div className={styles.stickerEmpty}>?</div>
            <div className={styles.stickerEmpty}>?</div>
          </div>
        </div>
      </div>
    </main>
  );
}
