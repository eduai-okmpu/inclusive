export interface MediaAsset {
  id: string;
  type: 'image' | 'video';
  url: string;
  altText: string;
}

// Этот массив заменяет Vercel Blob.
// Сюда вы добавляете прямые ссылки на картинки/видео из Яндекс Диска.
// Пример: В Яндекс Диске вы генерируете "публичную ссылку", 
// либо прямой URL (если доступен через API Яндекса).
export const YANDEX_MEDIA: Record<string, MediaAsset> = {
  'math-apple-1': {
    id: 'math-apple-1',
    type: 'image',
    url: 'https://mc.yandex.ru/pixel/example.png', // Замените на вашу прямую ссылку
    altText: 'Одно красное яблоко лежит на столе. Это пример для задачи по математике.',
  },
  'math-apple-2': {
    id: 'math-apple-2',
    type: 'image',
    url: 'https://mc.yandex.ru/pixel/example2.png', // Замените на вашу прямую ссылку
    altText: 'Два зеленых яблока нарисованы рядом с красным.',
  },
  'sticker-star': {
    id: 'sticker-star',
    type: 'image',
    url: 'https://mc.yandex.ru/pixel/star.png', 
    altText: 'Золотая звезда. Награда за прохождение урока.',
  }
};

export function getMedia(id: string): MediaAsset | undefined {
  return YANDEX_MEDIA[id];
}
