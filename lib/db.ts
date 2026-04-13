import { sql } from '@vercel/postgres';

// Обертка для безопасных вызовов к БД, которая не упадет, если ключи Vercel Postgres еще не подключены

export async function safeQuery(queryStr: string, params: any[] = []) {
  try {
    if (!process.env.POSTGRES_URL) {
      console.warn("Vercel Postgres is not configured. Falling back to mock.");
      return { rows: [] };
    }
    
    // В реальном проекте вы будете использовать защищенные транзакции sql``
    // Для демо-целей и обертки мы используем сырые запросы или возвращаем мок
    return { rows: [] }; 
  } catch (error) {
    console.error("DB Error:", error);
    return { rows: [] };
  }
}

export async function initDb() {
  if (!process.env.POSTGRES_URL) return;

  try {
    await sql`
      CREATE TABLE IF NOT EXISTS profiles (
        user_id VARCHAR(255) PRIMARY KEY,
        settings_json JSONB
      );
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS content (
        id VARCHAR(255) PRIMARY KEY,
        title VARCHAR(255),
        raw_text TEXT,
        simplified_text TEXT,
        media_id VARCHAR(255)
      );
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS user_progress (
        user_id VARCHAR(255),
        lesson_id VARCHAR(255),
        is_completed BOOLEAN,
        last_accessed TIMESTAMP,
        PRIMARY KEY (user_id, lesson_id)
      );
    `;
    console.log("DB Initialized");
  } catch (error) {
    console.error("Failed to init DB:", error);
  }
}
