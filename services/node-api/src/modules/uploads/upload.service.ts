import { PutObjectCommand } from '@aws-sdk/client-s3';

import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

import { randomUUID } from 'crypto';

import { s3Client } from '../../config/s3';

export async function generateUploadUrl(fileType: string, folder: string) {
  const fileKey = `${folder}/${randomUUID()}`;

  const command = new PutObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET!,
    Key: fileKey,
    ContentType: fileType,
  });

  const signedUrl = await getSignedUrl(s3Client, command, {
    expiresIn: 60 * 5,
  });

  return {
    signedUrl,
    fileKey,
  };
}
