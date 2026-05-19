import { prisma } from '../../database/prisma';

export async function updateProfile(userId: string, data: any) {
  return prisma.user.update({
    where: {
      id: userId,
    },
    data,
  });
}

export async function getMyProfile(userId: string) {
  return prisma.user.findUnique({
    where: {
      id: userId,
    },
    include: {
      skills: true,
    },
  });
}

export async function addSkill(
  userId: string,
  data: {
    name: string;
    level?: string;
    years?: number;
  },
) {
  return prisma.skill.create({
    data: {
      ...data,
      userId,
    },
  });
}

export async function removeSkill(userId: string, skillId: string) {
  const skill = await prisma.skill.findUnique({
    where: {
      id: skillId,
    },
  });

  if (!skill || skill.userId !== userId) {
    throw new Error('Skill not found');
  }

  await prisma.skill.delete({
    where: {
      id: skillId,
    },
  });

  return true;
}
export async function getPublicProfile(userId: string) {
  return prisma.user.findUnique({
    where: {
      id: userId,
    },

    select: {
      id: true,
      firstName: true,
      lastName: true,
      headline: true,
      bio: true,
      avatarUrl: true,
      githubUrl: true,
      linkedinUrl: true,
      portfolioUrl: true,
      yearsOfExperience: true,

      skills: true,
    },
  });
}
export async function getMySessions(userId: string) {
  return prisma.session.findMany({
    where: {
      userId,
    },

    orderBy: {
      createdAt: 'desc',
    },
  });
}

export async function revokeSession(userId: string, sessionId: string) {
  const session = await prisma.session.findUnique({
    where: {
      id: sessionId,
    },
  });

  if (!session || session.userId !== userId) {
    throw new Error('Session not found');
  }

  await prisma.session.delete({
    where: {
      id: sessionId,
    },
  });

  return true;
}

export async function updateAvatar(userId: string, avatarUrl: string) {
  return prisma.user.update({
    where: {
      id: userId,
    },

    data: {
      avatarUrl,
    },
  });
}
