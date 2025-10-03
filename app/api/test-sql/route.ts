import { NextRequest, NextResponse } from 'next/server';
import { queryAzureSQL } from '@/lib/azure-sql';

export async function GET(req: NextRequest) {
  try {
    const result = await queryAzureSQL('SELECT 1 AS test');
    return NextResponse.json({ success: true, result });
  } catch (error) {
    return NextResponse.json({ success: false, error: error?.toString() }, { status: 500 });
  }
}