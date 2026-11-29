import multer from 'multer';
import { fileTypeFromBuffer } from 'file-type';
import { apiError } from '../utils/response.js';

// Allowed MIME types and extensions
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
export const MAX_IMAGE_FILE_SIZE_BYTES = Math.round(3.5 * 1024 * 1024); // 3.5 MB (safe under Vercel's 4.5 MB limit)
export const MAX_CATEGORY_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB max for single raw category upload

const storage = multer.memoryStorage();

function createImageUploader(maxBytes, maxFiles) {
  return multer({
    storage,
    limits: {
      fileSize: maxBytes,
      files: maxFiles,
    },
    fileFilter: (_req, file, cb) => {
      if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
        const error = new Error('Invalid file format. Only JPEG, PNG, and WebP images are permitted.');
        error.statusCode = 400;
        error.errorCode = 'INVALID_FILE_TYPE';
        return cb(error, false);
      }
      cb(null, true);
    },
  });
}

export const upload = createImageUploader(MAX_IMAGE_FILE_SIZE_BYTES, 8);
export const categoryUpload = createImageUploader(MAX_CATEGORY_IMAGE_BYTES, 1);

/**
 * Validates real magic numbers (file signature) of uploaded files in memory
 * to prevent disguised non-image files (e.g. polyglots or renamed .exe / .html)
 */
export async function validateImageMagicBytes(req, res, next) {
  const files = req.files || (req.file ? [req.file] : []);
  if (!files || files.length === 0) return next();

  for (const file of files) {
    if (!file.buffer) continue;
    const detected = await fileTypeFromBuffer(file.buffer);

    if (!detected || !ALLOWED_MIME_TYPES.has(detected.mime)) {
      return apiError(
        res,
        `File "${file.originalname}" is not a legitimate image. Binary signature mismatch (detected: ${detected?.mime || 'unknown'}).`,
        400,
        'INVALID_FILE_SIGNATURE'
      );
    }
    file.detectedMime = detected.mime;
  }

  next();
}

export function createUploadErrorHandler(maxLabel = '3.5MB') {
  return function uploadErrorHandler(err, _req, res, next) {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return apiError(res, `File too large. Maximum size is ${maxLabel}.`, 400, 'FILE_TOO_LARGE');
      }
      if (err.code === 'LIMIT_FILE_COUNT') {
        return apiError(res, 'Too many files uploaded.', 400, 'TOO_MANY_FILES');
      }
      return apiError(res, err.message, 400, 'UPLOAD_ERROR');
    }
    next(err);
  };
}

export const handleUploadErrors = createUploadErrorHandler('3.5MB');
export const handleCategoryUploadErrors = createUploadErrorHandler('4MB');
