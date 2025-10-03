export async function GET(req: NextRequest) {
  try {
    const reports = await queryAzureSQL('SELECT id, title, content FROM Reports ORDER BY id DESC');
    return NextResponse.json({ reports });
  } catch (error) {
    return NextResponse.json({ error: error?.toString() }, { status: 500 });
  }
}
import { NextRequest, NextResponse } from 'next/server';
import { queryAzureSQL } from '@/lib/azure-sql';

export async function POST(req: NextRequest) {
  const { title, content } = await req.json();
  try {
    await queryAzureSQL(
      `INSERT INTO Reports (title, content) VALUES ('${title.replace(/'/g, "''")}', '${content.replace(/'/g, "''")}')`
    );
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error?.toString() }, { status: 500 });
  }
}