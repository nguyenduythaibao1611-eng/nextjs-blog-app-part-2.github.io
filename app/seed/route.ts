// app/seed/route.ts (rút gọn)
import bcrypt from 'bcryptjs';
import { sql } from '@vercel/postgres';
import { placeholder_users } from '../lib/placeholder-data';

export async function GET() {
  // Tạo bảng
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    );
  `;

  // Chèn dữ liệu — hash password trước khi lưu
  for (const user of placeholder_users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    await sql`
      INSERT INTO users (id, name, email, password)
      VALUES (${user.id}, ${user.name}, ${user.email}, ${hashedPassword})
      ON CONFLICT (id) DO NOTHING;
    `;
  }

  return Response.json({ message: 'Database seeded successfully' });
}