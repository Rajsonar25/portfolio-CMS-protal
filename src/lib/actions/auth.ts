'use server';

import { cookies } from 'next/headers';
import { db } from '@/lib/db';
import { hashPassword, comparePasswords, signJWT, verifyJWT } from '@/lib/auth';
import { z } from 'zod';

const signupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  username: z.string().min(3, 'Username must be at least 3 characters').regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
});

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export async function signUpAction(data: z.infer<typeof signupSchema>) {
  try {
    const validated = signupSchema.parse(data);
    
    // Check if email already exists
    const existingUser = await db.user.findUnique({
      where: { email: validated.email },
    });
    
    if (existingUser) {
      return { success: false, error: 'Email already registered' };
    }
    
    // Check if username already exists
    const existingUsername = await db.portfolio.findUnique({
      where: { username: validated.username.toLowerCase() },
    });
    
    if (existingUsername) {
      return { success: false, error: 'Username is already taken' };
    }
    
    const hashedPassword = hashPassword(validated.password);
    
    // Create user and portfolio in a transaction
    const user = await db.user.create({
      data: {
        email: validated.email,
        password: hashedPassword,
        portfolio: {
          create: {
            username: validated.username.toLowerCase(),
            themeSettings: {
              create: {},
            },
            seoSettings: {
              create: {
                title: `${validated.username}'s Portfolio`,
                description: `Welcome to my portfolio!`,
              },
            },
            personal: {
              create: {
                name: validated.username,
                email: validated.email,
              },
            },
            socialLinks: {
              create: {},
            },
          },
        },
      },
    });
    
    const token = await signJWT({ userId: user.id, email: user.email });
    
    const cookieStore = await cookies();
    cookieStore.set('session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Something went wrong' };
  }
}

export async function loginAction(data: z.infer<typeof loginSchema>) {
  try {
    const validated = loginSchema.parse(data);
    
    const user = await db.user.findUnique({
      where: { email: validated.email },
      include: {
        portfolio: true
      }
    });
    
    if (!user || !comparePasswords(validated.password, user.password)) {
      return { success: false, error: 'Invalid email or password' };
    }
    
    const token = await signJWT({ userId: user.id, email: user.email });
    
    const cookieStore = await cookies();
    cookieStore.set('session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Something went wrong' };
  }
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('session');
  return { success: true };
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get('session')?.value;
  
  if (!token) return null;
  
  const payload = await verifyJWT(token);
  if (!payload) return null;
  
  try {
    const user = await db.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        email: true,
        portfolio: {
          select: {
            id: true,
            username: true,
          },
        },
      },
    });
    
    return user;
  } catch (error) {
    return null;
  }
}
