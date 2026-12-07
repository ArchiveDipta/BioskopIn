import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getProfile(req: any): Promise<{
        hasPassword: boolean;
        name: string | null;
        id: number;
        email: string | null;
        emailVerified: Date | null;
        image: string | null;
        role: import(".prisma/client").$Enums.Role;
    }>;
    updateProfile(req: any, updateUserDto: UpdateUserDto, files?: Express.Multer.File[]): Promise<{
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
    uploadProfilePhoto(req: any, files: Express.Multer.File[]): Promise<{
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
    changePassword(req: any, changePasswordDto: ChangePasswordDto): Promise<{
        message: string;
    }>;
    findAll(): Promise<{
        name: string | null;
        id: number;
        email: string | null;
        emailVerified: Date | null;
        image: string | null;
        role: import(".prisma/client").$Enums.Role;
    }[]>;
    findOne(id: number, req: any): Promise<{
        hasPassword: boolean;
        name: string | null;
        id: number;
        email: string | null;
        emailVerified: Date | null;
        image: string | null;
        role: import(".prisma/client").$Enums.Role;
    }>;
    update(id: number, req: any, updateUserDto: UpdateUserDto, files?: Express.Multer.File[]): Promise<{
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
    remove(id: number): Promise<{
        message: string;
    }>;
}
