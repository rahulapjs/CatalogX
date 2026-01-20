import { Request, Response } from 'express';
import { AuthService } from './auth.service';

export class AuthController {
    static async register(req: Request, res: Response) {
        try {
            const { email, password } = req.body;
            const user = await AuthService.register(email, password);

            const { password_hash, ...userWithoutPassword } = user;
            res.status(201).json(userWithoutPassword);
        } catch (err: any) {
            if (err.code === '23505') { // Unique constraint violation
                return res.status(400).json({ message: 'Email already exists' });
            }
            throw err;
        }
    }

    static async login(req: Request, res: Response) {
        const { email, password } = req.body;
        const result = await AuthService.login(email, password);

        if (!result) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        res.json(result);
    }
}
