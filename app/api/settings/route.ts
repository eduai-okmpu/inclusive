import { NextResponse } from 'next/response';
import { sql } from '@vercel/postgres';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const mockUserId = 'user-1'; // In reality from session

    if (process.env.POSTGRES_URL) {
      await sql`
        INSERT INTO profiles (user_id, settings_json)
        VALUES (${mockUserId}, ${JSON.stringify(body)})
        ON CONFLICT (user_id) 
        DO UPDATE SET settings_json = EXCLUDED.settings_json;
      `;
    }

    return NextResponse.json({ success: true, message: 'Settings saved.' });
  } catch (error: any) {
    console.error("Settings DB Error:", error.message);
    return NextResponse.json(
      { error: 'Failed to save settings' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const mockUserId = 'user-1'; 
    if (process.env.POSTGRES_URL) {
      const { rows } = await sql`SELECT settings_json FROM profiles WHERE user_id = ${mockUserId}`;
      if (rows.length > 0) return NextResponse.json(rows[0].settings_json);
    }
    return NextResponse.json(null);
  } catch (error) {
    return NextResponse.json(null);
  }
}
