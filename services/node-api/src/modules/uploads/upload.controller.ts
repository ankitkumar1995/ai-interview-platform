import { Request, Response } from 'express';

import * as uploadService from './upload.service';

import { generateUploadUrlSchema } from './upload.validation';

export async function generateUploadUrl(req: Request, res: Response) {
  try {
    const validatedData = generateUploadUrlSchema.parse(req.body);

    const folder =
      validatedData.uploadType === 'avatar' ? 'avatars' : 'resumes';

    const result = await uploadService.generateUploadUrl(
      validatedData.fileType,
      folder,
    );

    return res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,

      message: error instanceof Error ? error.message : 'Failed',
    });
  }
}
