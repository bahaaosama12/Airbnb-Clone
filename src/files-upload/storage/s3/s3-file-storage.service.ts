import { Injectable } from '@nestjs/common';
import { S3 } from '@aws-sdk/client-s3';
import { ConfigService } from '@nestjs/config';
import { EnvironmentInterface } from '../../../common/configuration/enviroment.interface.js';
import { Upload } from '@aws-sdk/lib-storage';
import { Readable } from 'node:stream';
import { randomUUID } from 'node:crypto';
import bytes from 'bytes';
import { BadRequestException } from '../../../common/errors-handling/custom-exceptions/bad-request.exception.js';
import { MulterFile } from '../../types/multer-file.type.js';

@Injectable()
export class S3FileStorageService {
  private readonly s3Client: S3;
  private readonly bucketName: string;
  private readonly region: string;
  private readonly accessKeyId: string;
  private readonly secretAccessKey: string;
  private readonly endpoint: string;

  constructor(
    private readonly configService: ConfigService<EnvironmentInterface>,
  ) {
    this.bucketName = this.configService.getOrThrow<string>(
      'awsS3.bucketName',
      { infer: true },
    );
    this.region = this.configService.getOrThrow<string>('awsS3.region', {
      infer: true,
    });
    this.accessKeyId = this.configService.getOrThrow<string>(
      'awsS3.accessKeyId',
      {
        infer: true,
      },
    );
    this.endpoint = this.configService.getOrThrow<string>('awsS3.endpoint', {
      infer: true,
    });

    this.secretAccessKey = this.configService.getOrThrow<string>(
      'awsS3.secretAccessKey',
      { infer: true },
    );

    this.s3Client = new S3({
      endpoint: this.endpoint, // endpoint = undefind - aws s3 generate virsual urle
      forcePathStyle: Boolean(this.endpoint), // force path style for minio - in production  = false
      region: this.region,
      credentials: {
        accessKeyId: this.accessKeyId,
        secretAccessKey: this.secretAccessKey,
      },
    });
  }

  async uploadFile(file: MulterFile): Promise<string> {
    // 1) generate unique file name
    const uniqueFileName = this.generateUniqueFileName(file);

    // 2) upload file to s3
    const upload = new Upload({
      client: this.s3Client,
      params: {
        Bucket: this.bucketName,
        Key: uniqueFileName,
        Body: Readable.from(file.buffer),
        ContentType: file.mimetype,
      },
      // upload up to 4 parts in parallel
      queueSize: 4,
      // min part size = 5  MB
      partSize: bytes('5MB') as number,
    });

    upload.on('httpUploadProgress', (progress) => {
      console.log('Upload progress:', progress);
    });

    try {
      const result = await upload.done();
      return result.Location as string; // return file url
    } catch (error) {
      console.log(error);
      throw new BadRequestException('Failed to upload file');
    }
  }

  async deleteFiles(url: string | string[]): Promise<void> {
    const urls = Array.isArray(url) ? url : [url];
    if (urls.length === 0) return;

    try {
      // Extract object key from full URL
      const keys = urls.map((url) => {
        const urlObj = new URL(url);
        // For path-style: http://endpoint/bucket/key -> /bucket/key
        // For virtual-hosted: http://bucket.endpoint/key -> /key
        const pathname = urlObj.pathname;
        // Remove leading bucket name from path if present (path-style)
        const bucketPrefix = `/${this.bucketName}/`;
        return pathname.startsWith(bucketPrefix)
          ? pathname.slice(bucketPrefix.length)
          : pathname.slice(1); // Remove leading slash
      });

      await this.s3Client.deleteObjects({
        Bucket: this.bucketName,
        Delete: {
          Objects: keys.map((key) => ({ Key: key })),
        },
      });
    } catch (err) {
      console.log(err);
      throw new BadRequestException('Failed to delete file from s3');
    }
  }

  private generateUniqueFileName(file: MulterFile): string {
    const extension = file.mimetype === 'image/png' ? 'png' : 'jpg';
    return randomUUID() + '.' + extension;
  }
}
