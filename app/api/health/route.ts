import { NextResponse } from "next/server";
import { Pool } from 'pg';

const pool = new Pool({connectionString: process.env.DATABASE_URL});

export async function GET() {
    try {
        const result = await pool.query('SELECT NOW()');
        return NextResponse.json({status: 'ok', time: result.rows[0] });
      } catch (error) {
        return NextResponse.json({status: 'error', message: String(error) }, {status: 500});
      }
    }