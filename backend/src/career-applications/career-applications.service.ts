
import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConfigService } from '@nestjs/config';

import { v2 as cloudinary } from 'cloudinary';
import { randomUUID } from 'crypto';

import {
  CareerApplication,
  CareerApplicationDocument,
} from './schemas/career-application.schema.js';

@Injectable()
export class CareerApplicationsService {
  constructor(
    @InjectModel(CareerApplication.name)
    private readonly applicationModel: Model<CareerApplicationDocument>,

    private readonly configService: ConfigService,
  ) {
    cloudinary.config({
      cloud_name: this.configService.get<string>(
        'CLOUDINARY_CLOUD_NAME',
      ),
      api_key: this.configService.get<string>(
        'CLOUDINARY_API_KEY',
      ),
      api_secret: this.configService.get<string>(
        'CLOUDINARY_API_SECRET',
      ),
      secure: true,
    });
  }

  private uploadCV(file: Express.Multer.File): Promise<any> {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: 'shinde-mane-associates/career-cvs',
          public_id: randomUUID(),
          resource_type: 'raw',
          type: 'authenticated',
        },
        (error, result) => {
          if (error) {
            return reject(error);
          }

          if (!result) {
            return reject(
              new Error('Cloudinary did not return an upload result.'),
            );
          }

          resolve(result);
        },
      );

      uploadStream.end(file.buffer);
    });
  }

  async create(
    body: any,
    file: Express.Multer.File,
  ) {
    const {
      name,
      dob,
      phone,
      email,
      education,
      experience,
      message,
    } = body;

    if (
      !name?.trim() ||
      !dob ||
      !phone?.trim() ||
      !email?.trim() ||
      !education?.trim() ||
      !experience?.trim() ||
      !message?.trim()
    ) {
      throw new BadRequestException(
        'Please complete all required fields.',
      );
    }

    if (!file) {
      throw new BadRequestException('Please upload your CV.');
    }

   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  throw new BadRequestException(
    'Please enter a valid email address.',
  );
}

    let uploadedFile: any = null;

    try {
      // Upload CV to Cloudinary
      uploadedFile = await this.uploadCV(file);

      // Save applicant details and Cloudinary reference in MongoDB
      const application = await this.applicationModel.create({
        name: name.trim(),
        dob,
        phone: phone.trim(),
        email: email.trim().toLowerCase(),
        education: education.trim(),
        experience: experience.trim(),
        message: message.trim(),

        cvPublicId: uploadedFile.public_id,
        cvOriginalName: file.originalname,
        cvMimeType: file.mimetype,
        cvSize: file.size,
        cvResourceType: 'raw',
      });

      return {
        message: 'Your career application has been submitted successfully.',
        applicationId: application._id,
      };
    } catch (error) {
      // Remove uploaded CV if saving the MongoDB record fails
      if (uploadedFile?.public_id) {
        try {
          await cloudinary.uploader.destroy(
            uploadedFile.public_id,
            {
              resource_type: 'raw',
              type: 'authenticated',
            },
          );
        } catch (cleanupError) {
          console.error(
            'Cloudinary cleanup error:',
            cleanupError,
          );
        }
      }

      console.error('Career Application Error:', error);

      if (error instanceof BadRequestException) {
        throw error;
      }

      throw new InternalServerErrorException(
        'Unable to submit your application. Please try again.',
      );
    }
  }
}
