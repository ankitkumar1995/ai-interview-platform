import { prisma } from '../../database/prisma';

export async function createInterview(userId: string, data: any) {
  const interview = await prisma.interview.create({
    data: {
      title: data.title,

      description: data.description,

      type: data.type,

      scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : null,

      durationMinutes: data.durationMinutes,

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
