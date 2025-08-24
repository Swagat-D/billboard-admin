/* eslint-disable @typescript-eslint/no-explicit-any */
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 12;
  return bcrypt.hash(password, saltRounds);
};

export const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

export const generateToken = (payload: any): string => {
  const secret = process.env.JWT_SECRET || 'fallback-secret';
  return jwt.sign(payload, secret, { expiresIn: '24h' });
};

export const verifyToken = (token: string): any => {
  const secret = process.env.JWT_SECRET || 'fallback-secret';
  try {
    return jwt.verify(token, secret);
  } catch (error) {
    console.error(error)
    return null;
  }
};

export const checkPassword = async (inputPassword: string): Promise<boolean> => {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    console.error('ADMIN_PASSWORD not set in environment variables');
    return false;
  }
  
  // For simplicity, we'll do direct comparison
  // In production, you should hash the password in env
  return inputPassword === adminPassword;
};