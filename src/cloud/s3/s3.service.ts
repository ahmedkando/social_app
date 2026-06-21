import { ICloudProvider } from "../cloud.interface";
import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";

export class S3CloudProvider implements ICloudProvider {
    private client: S3Client;
    private bucket: string;

    constructor(opts?: { region?: string; credentials?: { accessKeyId: string; secretAccessKey: string }; bucket?: string }) {
        const region = opts?.region || process.env.AWS_REGION || "us-east-1";
        const credentials = opts?.credentials
            || (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY
                ? { accessKeyId: process.env.AWS_ACCESS_KEY_ID, secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY }
                : undefined as any);
        this.client = new S3Client({ region, credentials });
        this.bucket = opts?.bucket || process.env.AWS_S3_BUCKET || "";
        if (!this.bucket) {
            // leave empty; upload will throw if bucket missing
        }
    }

    async upload(file: Express.Multer.File, path: string): Promise<string> {
        if (!this.bucket) throw new Error("S3 bucket not configured (AWS_S3_BUCKET)");
        const key = `${path.replace(/(^\/|\/+$)/g, "")}/${Date.now()}_${file.originalname}`;
        const command = new PutObjectCommand({ Bucket: this.bucket, Key: key, Body: file.buffer, ContentType: file.mimetype });
        await this.client.send(command);
        return key;
    }

    async getFile(key: string): Promise<NodeJS.ReadableStream | null> {
        if (!this.bucket) throw new Error("S3 bucket not configured (AWS_S3_BUCKET)");
        try {
            const command = new GetObjectCommand({ Bucket: this.bucket, Key: key });
            const resp = await this.client.send(command);
            // Body can be stream or Uint8Array; cast to ReadableStream if available
            // @ts-ignore
            return resp.Body as unknown as NodeJS.ReadableStream;
        } catch (err: any) {
            if (err?.name === "NoSuchKey" || err?.$metadata?.httpStatusCode === 404) return null;
            throw err;
        }
    }

    async delete(key: string): Promise<void> {
        if (!this.bucket) throw new Error("S3 bucket not configured (AWS_S3_BUCKET)");
        const command = new DeleteObjectCommand({ Bucket: this.bucket, Key: key });
        await this.client.send(command);
    }
}
