import { PrismaService } from "../../prisma/prisma.service";
import { CreateMovieDto } from './dto/create-movie.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { StorageService } from "../storage/storage.service";
export declare class MoviesService {
    private readonly prisma;
    private readonly storageService;
    constructor(prisma: PrismaService, storageService: StorageService);
    private ensureDefaultCategories;
    getCategories(): Promise<{
        name: string;
        id: number;
        createdAt: Date;
    }[]>;
    createCategory(createCategoryDto: CreateCategoryDto): Promise<{
        name: string;
        id: number;
        createdAt: Date;
    }>;
    removeCategory(id: number): Promise<{
        name: string;
        id: number;
        createdAt: Date;
    }>;
    private normalizeOptionalText;
    create(createMovieDto: CreateMovieDto, file?: Express.Multer.File, baseUrl?: string): Promise<{
        category: string | null;
        title: string;
        description: string | null;
        duration: number;
        posterUrl: string | null;
        trailerUrl: string | null;
        ageRating: string | null;
        id: number;
    } & {
        trailerEmbedUrl: string | null;
    }>;
    findAllActive(category?: string): Promise<({
        showtimes: {
            id: number;
            startTime: Date;
            movieId: number;
            studioId: number;
            price: number;
        }[];
    } & {
        category: string | null;
        title: string;
        description: string | null;
        duration: number;
        posterUrl: string | null;
        trailerUrl: string | null;
        ageRating: string | null;
        id: number;
    } & {
        trailerEmbedUrl: string | null;
    })[]>;
    findOne(id: number): Promise<{
        showtimes: ({
            studio: {
                cinema: {
                    name: string;
                    id: number;
                    city: string;
                    address: string | null;
                };
            } & {
                name: string;
                id: number;
                movieId: number | null;
                cinemaId: number;
                movieTitle: string | null;
                totalCapacity: number;
                rows: number | null;
                seatsPerRow: number | null;
                screeningTimes: import("@prisma/client/runtime/library").JsonValue | null;
                startDate: Date | null;
                endDate: Date | null;
            };
        } & {
            id: number;
            startTime: Date;
            movieId: number;
            studioId: number;
            price: number;
        })[];
    } & {
        category: string | null;
        title: string;
        description: string | null;
        duration: number;
        posterUrl: string | null;
        trailerUrl: string | null;
        ageRating: string | null;
        id: number;
    } & {
        trailerEmbedUrl: string | null;
    }>;
    update(id: number, updateMovieDto: any, file?: Express.Multer.File, baseUrl?: string): Promise<{
        category: string | null;
        title: string;
        description: string | null;
        duration: number;
        posterUrl: string | null;
        trailerUrl: string | null;
        ageRating: string | null;
        id: number;
    } & {
        trailerEmbedUrl: string | null;
    }>;
    uploadPoster(id: number, file: Express.Multer.File, baseUrl?: string): Promise<{
        category: string | null;
        title: string;
        description: string | null;
        duration: number;
        posterUrl: string | null;
        trailerUrl: string | null;
        ageRating: string | null;
        id: number;
    } & {
        trailerEmbedUrl: string | null;
    }>;
    remove(id: number): Promise<{
        category: string | null;
        title: string;
        description: string | null;
        duration: number;
        posterUrl: string | null;
        trailerUrl: string | null;
        ageRating: string | null;
        id: number;
    }>;
}
