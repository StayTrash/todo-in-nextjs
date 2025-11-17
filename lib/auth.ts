import jwt from 'jsonwebtoken'

export const generateToken = (userId: string) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET!, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });

    return token;
} 