import { PrismaService } from "../../prisma/prisma.service";
import { StorageService } from "../storage/storage.service";
import { UpdateUserDto } from './dto/update-user.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
export declare class UsersService {
    private readonly prisma;
    private readonly storageService;
    constructor(prisma: PrismaService, storageService: StorageService);
    getProfile(userId: number): Promise<{
        hasPassword: boolean;
        name: string | null;
        id: number;
        email: string | null;
        emailVerified: Date | null;
        image: string | null;
        role: import(".prisma/client").$Enums.Role;
    }>;
    findAll(): Promise<{
        name: string | null;
        id: number;
        email: string | null;
        emailVerified: Date | null;
        image: string | null;
        role: import(".prisma/client").$Enums.Role;
    }[]>;
    findOne(targetId: number, currentUser: any): Promise<{
        hasPassword: boolean;
        name: string | null;
        id: number;
        email: string | null;
        emailVerified: Date | null;
        image: string | null;
        role: import(".prisma/client").$Enums.Role;
    }>;
    updateUser(targetId: number, currentUser: any, updateUserDto: UpdateUserDto, file?: Express.Multer.File, baseUrl?: string): Promise<{
        message: string;
        user: {
            name: string | null;
            id: number;
            email: string | null;
            emailVerified: Date | null;
            image: string | null;
            role: import(".prisma/client").$Enums.Role;
        };
    }>;
    uploadProfilePhoto(userId: number, file: Express.Multer.File, baseUrl?: string): Promise<{
        message: string;
        imageUrl: string;
        user: {
            name: string | null;
            id: number;
            email: string | null;
            emailVerified: Date | null;
            image: string | null;
            role: import(".prisma/client").$Enums.Role;
        };
    }>;
    changePassword(userId: number, changePasswordDto: ChangePasswordDto): Promise<{
        message: string;
    }>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
