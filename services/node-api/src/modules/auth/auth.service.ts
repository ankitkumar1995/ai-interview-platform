import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../../database/prisma';
import { SignupInput, LoginInput } from './auth.types';
import { generateAccessToken, generateRefreshToken } from './auth.utils';

export async function signup(input: SignupInput) {
  const { email, password, firstName, lastName } = input;
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new Error('User already exists');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      firstName,
      lastName,
    },
  });

  const accessToken = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, {
    expiresIn: '7d',
  });
  const refreshToken = jwt.sign(
    { userId: user.id },
    process.env.REFRESH_SECRET!,
    { expiresIn: '30d' },
  );

  return { user, accessToken, refreshToken };
}

export async function login(input: LoginInput) {
  const { email, password } = input;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new Error('Invalid credentials');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new Error('Invalid credentials');
  }

  const accessToken = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, {
    expiresIn: '7d',
  });
  const refreshToken = jwt.sign(
    { userId: user.id },
    process.env.REFRESH_SECRET!,
    { expiresIn: '30d' },
  );
  const refreshTokenHash = await bcrypt.hash(refreshToken, 10);
  await prisma.session.create({
    data: {
      userId: user.id,
      refreshTokenHash,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });
  return { user, accessToken, refreshToken };
}

export async function refreshSession(refreshToken: string) {
  try {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET!) as {
      userId: string;
    };

    const sessions = await prisma.session.findMany({
      where: {
        userId: decoded.userId,
      },
    });

    let validSession = null;

    for (const session of sessions) {
      const isMatch = await bcrypt.compare(
        refreshToken,
        session.refreshTokenHash,
      );

      if (isMatch) {
        validSession = session;
        break;
      }
    }

    if (!validSession) {
      throw new Error('Invalid refresh token');
    }

    await prisma.session.delete({
      where: {
        id: validSession.id,
      },
    });

    const newAccessToken = generateAccessToken(decoded.userId);

    const newRefreshToken = generateRefreshToken(decoded.userId);

    const newRefreshTokenHash = await bcrypt.hash(newRefreshToken, 10);

    await prisma.session.create({
      data: {
        userId: decoded.userId,
        refreshTokenHash: newRefreshTokenHash,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  } catch {
    throw new Error('Refresh failed');
  }
}
