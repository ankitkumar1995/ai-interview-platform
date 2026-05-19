import { Worker } from 'bullmq';

new Worker(
  'resume-processing',

  async (job) => {
    console.log('Processing resume:', job.data.resumeId);

    /**
     * future:
     * - extract PDF text
     * - AI parsing
     * - ATS scoring
     * - embeddings
     */
  },

  {
    connection: {
      host: 'localhost',
      port: 6379,
    },
  },
);
