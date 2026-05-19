import { Queue } from 'bullmq';

export const resumeQueue = new Queue('resume-processing', {
  connection: {
    host: 'localhost',
    port: 6379,
  },
});
