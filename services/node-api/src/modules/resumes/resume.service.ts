import { prisma } from '../../database/prisma';
import { resumeQueue } from './resume.queue';

export async function createResume(
  userId: string,
  data: {
    fileUrl: string;
    originalName: string;
    fileSize: number;
    mimeType: string;
  },
) {
  const latestResume = await prisma.resume.findFirst({
    where: {
      userId,
    },

    orderBy: {
      version: 'desc',
    },
  });

  const version = latestResume ? latestResume.version + 1 : 1;

  const resume = await prisma.resume.create({
    data: {
      ...data,
      userId,
      version,
    },
  });
  await resumeQueue.add('process-resume', {
    resumeId: resume.id,
  });
  return resume;
}
