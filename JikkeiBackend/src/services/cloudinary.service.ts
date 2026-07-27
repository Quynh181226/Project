import { v2 as cloudinary } from 'cloudinary'
import { env } from '../config/env.js'

export type UploadedCloudinaryImage = {
  publicId: string
  secureUrl: string
  width: number | null
  height: number | null
  bytes: number | null
  format: string | null
}

function isConfigured() {
  return Boolean(env.CLOUDINARY_CLOUD_NAME && env.CLOUDINARY_API_KEY && env.CLOUDINARY_API_SECRET)
}

function configureCloudinary() {
  if (!isConfigured()) {
    return false
  }

  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  })
  return true
}

export async function uploadExperienceImage(buffer: Buffer, filename: string): Promise<UploadedCloudinaryImage> {
  if (!configureCloudinary()) {
    throw new Error('Cloudinary is not configured.')
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'jikkei/experiences',
        resource_type: 'image',
        use_filename: true,
        unique_filename: true,
        filename_override: filename,
        overwrite: false,
      },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error('Cloudinary upload failed.'))
          return
        }
        resolve({
          publicId: result.public_id,
          secureUrl: result.secure_url,
          width: result.width ?? null,
          height: result.height ?? null,
          bytes: result.bytes ?? null,
          format: result.format ?? null,
        })
      },
    )
    stream.end(buffer)
  })
}

export async function deleteExperienceImage(publicId: string) {
  if (!configureCloudinary()) {
    throw new Error('Cloudinary is not configured.')
  }

  const result = await cloudinary.uploader.destroy(publicId, { resource_type: 'image', invalidate: true })
  if (result.result !== 'ok' && result.result !== 'not found') {
    throw new Error('Cloudinary image deletion failed.')
  }
}
