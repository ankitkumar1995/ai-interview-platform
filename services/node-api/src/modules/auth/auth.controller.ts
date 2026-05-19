import { Request, Response } from 'express';
import { signupSchema, loginSchema } from './auth.validation';
import * as authService from './auth.service';
import { prisma } from '../../database/prisma';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { AuthRequest } from './auth.middleware';
export async function signup(req: Request, res: Response) {
  try {
    const validatedData = signupSchema.parse(req.body);

    const result = await authService.signup(validatedData);

    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
    });

    return res.status(201).json({
      success: true,
      accessToken: result.accessToken,
      user: result.user,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : 'Something went wrong',
    });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const validatedData = loginSchema.parse(req.body);

    const result = await authService.login(validatedData);

    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
    });

    return res.json({
      success: true,
      accessToken: result.accessToken,
      user: result.user,
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error instanceof Error ? error.message : 'Login failed',
    });
  }
}

export async function refresh(req: Request, res: Response) {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      throw new Error('No refresh token');
    }

    const result = await authService.refreshSession(refreshToken);

    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
    });

    return res.json({
      success: true,
      accessToken: result.accessToken,
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error instanceof Error ? error.message : 'Refresh failed',
    });
  }
}

export async function logout(req: Request, res: Response) {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (refreshToken) {
      const decoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET!) as {
        userId: string;
      };

      const sessions = await prisma.session.findMany({
        where: {
          userId: decoded.userId,
        },
      });

      for (const session of sessions) {
        const isMatch = await bcrypt.compare(
          refreshToken,
          session.refreshTokenHash,
        );

        if (isMatch) {
          await prisma.session.delete({
            where: {
              id: session.id,
            },
          });

          break;
        }
      }
    }

    res.clearCookie('refreshToken');

    return res.json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch {
    return res.json({
      success: true,
      message: 'Logged out',
    });
  }
}

export async function me(req: AuthRequest, res: Response) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: req.userId,
      },
    });

    return res.json({
      success: true,
      user,
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: 'Failed',
    });
  }
}

export async function adminController(_req: Request, res: Response) {
  return res.json({
    success: true,
    message: 'Welcome Admin',
  });
}
