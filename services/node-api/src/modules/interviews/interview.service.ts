import { prisma } from '../../database/prisma';
import crypto from 'crypto';

export async function createInterview(userId: string, data: any) {
  const interview = await prisma.interview.create({
    data: {
      title: data.title,

      description: data.description,

      type: data.type,

      scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : null,

      durationMinutes: data.durationMinutes,
      roomId: generateRoomId(),

      meetingToken: crypto.randomUUID(),
      createdById: userId,

      participants: {
        create: [
          ...data.participantIds.map((participantId: string) => ({
            userId: participantId,
            role: 'CANDIDATE',
          })),

          {
            userId,
            role: 'INTERVIEWER',
          },
        ],
      },
    },

    include: {
      participants: true,
    },
  });

  return interview;
}

export async function listInterviews(userId: string) {
  return prisma.interview.findMany({
    where: {
      participants: {
        some: {
          userId,
        },
      },
    },

    include: {
      participants: {
        include: {
          user: true,
        },
      },
    },

    orderBy: {
      createdAt: 'desc',
    },
  });
}
export async function getInterviewById(userId: string, interviewId: string) {
  return prisma.interview.findFirst({
    where: {
      id: interviewId,

      participants: {
        some: {
          userId,
        },
      },
    },

    include: {
      participants: {
        include: {
          user: true,
        },
      },
    },
  });
}

export async function updateInterview(
  userId: string,
  interviewId: string,
  data: any,
) {
  const existingInterview = await prisma.interview.findFirst({
    where: {
      id: interviewId,
      createdById: userId,
    },
  });

  if (!existingInterview) {
    throw new Error('Interview not found');
  }

  return prisma.interview.update({
    where: {
      id: interviewId,
    },

    data: {
      ...data,

      scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : undefined,
    },
  });
}

export async function cancelInterview(
  userId: string,
  interviewId: string,
  reason?: string,
) {
  const interview = await prisma.interview.findFirst({
    where: {
      id: interviewId,
      createdById: userId,
    },
  });

  if (!interview) {
    throw new Error('Interview not found');
  }

  return prisma.interview.update({
    where: {
      id: interviewId,
    },

    data: {
      status: 'CANCELLED',
      cancelReason: reason,
    },
  });
}

export async function validateInterviewJoin(userId: string, roomId: string) {
  const interview = await prisma.interview.findFirst({
    where: {
      roomId,

      participants: {
        some: {
          userId,
        },
      },
    },
  });

  if (!interview) {
    throw new Error('Access denied');
  }

  if (interview.status === 'CANCELLED') {
    throw new Error('Interview cancelled');
  }

  return interview;
}

function generateRoomId() {
  return crypto.randomBytes(8).toString('hex');
}
