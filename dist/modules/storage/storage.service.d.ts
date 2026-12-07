import { PrismaService } from "../../prisma/prisma.service";
export declare class StorageService {
    private readonly prisma;
    private supabase;
    constructor(prisma: PrismaService);
    validateImageFile(file: Express.Multer.File): void;
    uploadFile(bucket: string, path: string, fileBuffer: Buffer, mimeType: string, baseUrl?: string): Promise<string>;
    getFile(filename: string): Promise<{
        data: Buffer;
        id: number;
        filename: string;
        mimeType: string;
        createdAt: Date;
    }>;
}
