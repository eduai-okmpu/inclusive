import { NextResponse } from 'next/response';
import { sql } from '@vercel/postgres';

export async function POST(request: Request) {
  try {
    const { lessonId, isCompleted } = await request.json();
    const mockUserId = 'user-1';

    if (process.env.POSTGRES_URL) {
      await sql`
        INSERT INTO user_progress (user_id, lesson_id, is_completed, last_accessed)
        VALUES (${mockUserId}, ${lessonId}, ${isCompleted}, NOW())
        ON CONFLICT (user_id, lesson_id) 
        DO UPDATE SET 
          is_completed = EXCLUDED.is_completed,
          last_accessed = EXCLUDED.last_accessed;
      `;
    }

    return NextResponse.json({ success: true, message: 'Progress saved.' });
  } catch (error: any) {
    console.error("Progress DB Error:", error.message);
    return NextResponse.json(
      { error: 'Failed to save progress' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const lessonId = searchParams.get('lessonId');
    const mockUserId = 'user-1'; 

    if (process.env.POSTGRES_URL) {
      if (lessonId) {
        const { rows } = await sql`SELECT * FROM user_progress WHERE user_id = ${mockUserId} AND lesson_id = ${lessonId}`;
        return NextResponse.json(rows[0] || null);
      } else {
         const { rows } = await sql`SELECT * FROM user_progress WHERE user_id = ${mockUserId}`;
         return NextResponse.json(rows);
      }
    }
    return NextResponse.json([]);
  } catch (error) {
    return NextResponse.json([]);
  }
}
