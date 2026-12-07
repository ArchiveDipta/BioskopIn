import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
export declare class MoviesController {
    private readonly moviesService;
    constructor(moviesService: MoviesService);
    create(createMovieDto: CreateMovieDto, file: Express.Multer.File | undefined, req: any): Promise<{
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
    findAll(category?: string): Promise<({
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
    uploadPoster(id: number, files: Express.Multer.File[], req: any): Promise<{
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
    update(id: number, updateMovieDto: UpdateMovieDto, file: Express.Multer.File | undefined, req: any): Promise<{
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
