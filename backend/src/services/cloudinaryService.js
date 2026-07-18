const streamifier = require('streamifier');
const cloudinary = require('../config/cloudinary');
const AppError = require('../utils/AppError');
const logger = require('../utils/logger');

/**
 * Streams an in-memory file buffer (from multer) up to Cloudinary as a "raw"
 * resource (PDF/DOCX are not images, so they must use resource_type: raw).
 */
const uploadResumeBuffer = (fileBuffer, originalName, userId) =>
  new Promise((resolve, reject) => {
    const safeName = originalName.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9-_]/g, '_');
    const publicId = `resumes/${userId}/${Date.now()}_${safeName}`;

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        resource_type: 'raw',
        public_id: publicId,
        overwrite: false,
      },
      (error, result) => {
        if (error) {
          logger.error(`Cloudinary upload failed: ${error.message}`);
          return reject(new AppError('Resume upload failed. Please try again.', 502));
        }
        resolve(result);
      }
    );

    streamifier.createReadStream(fileBuffer).pipe(uploadStream);
  });

const deleteResume = async (publicId) => {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: 'raw' });
  } catch (error) {
    logger.error(`Failed to delete Cloudinary resource ${publicId}: ${error.message}`);
  }
};

module.exports = { uploadResumeBuffer, deleteResume };
