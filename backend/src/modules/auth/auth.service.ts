import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../../config/db';
import { env } from '../../config/env';
import { User } from './auth.types';

export class AuthService {
    static async register(email: string, password: string): Promise<User> {
        const passwordHash = await bcrypt.hash(password, 10);

        const result = await db.query<User>(
            'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING *',
            [email, passwordHash]
        );

        return result.rows[0];
    }

    static async login(email: string, password: string): Promise<{ user: Omit<User, 'password_hash'>; token: string } | null> {
        const result = await db.query<User>(
            'SELECT * FROM users WHERE email = $1',
            [email]
        );

        const user = result.rows[0];
        if (!user) return null;

        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
        if (!isPasswordValid) return null;

        const token = jwt.sign({ id: user.id, email: user.email }, env.JWT_SECRET, {
            expiresIn: '24h',
        });

        const { password_hash, ...userWithoutPassword } = user;
        return { user: userWithoutPassword, token };
    }
}
