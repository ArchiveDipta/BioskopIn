import { PrismaService } from "../../prisma/prisma.service";
import { CreateStudioDto } from './dto/create-studio.dto';
import { UpdateStudioDto } from './dto/update-studio.dto';
export declare class StudiosService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private parseDateOrThrow;
    private validateDateRange;
    private resolveMovieForStudio;
    private buildSeatsData;
    create(createStudioDto: CreateStudioDto): Promise<Omit<{
        movie: {
            category: string | null;
            title: string;
            description: string | null;
            duration: number;
            posterUrl: string | null;
            trailerUrl: string | null;
            ageRating: string | null;
            id: number;
        } | null;
        cinema: {
            name: string;
            id: number;
            city: string;
            address: string | null;
        };
        showtimes: ({
            movie: {
                category: string | null;
                title: string;
                description: string | null;
                duration: number;
                posterUrl: string | null;
                trailerUrl: string | null;
                ageRating: string | null;
                id: number;
            };
        } & {
            id: number;
            startTime: Date;
            movieId: number;
            studioId: number;
            price: number;
        })[];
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
    }, "showtimes"> & {
        rows: number | null;
        seatsPerRow: number | null;
        movie: {
            trailerEmbedUrl: string | null;
            id: number;
            title: string;
            description: string | null;
            duration: number;
            posterUrl: string | null;
            trailerUrl: string | null;
            category: string | null;
            ageRating: string | null;
        } | null;
        movieTitle: string | null;
        movieTitles: string[];
        screeningTimes: string[];
        startDate: string | Date | null;
        endDate: string | Date | null;
    }>;
    findAll(cinemaId?: number, movieTitle?: string): Promise<(Omit<{
        movie: {
            category: string | null;
            title: string;
            description: string | null;
            duration: number;
            posterUrl: string | null;
            trailerUrl: string | null;
            ageRating: string | null;
            id: number;
        } | null;
        cinema: {
            name: string;
            id: number;
            city: string;
            address: string | null;
        };
        showtimes: ({
            movie: {
                category: string | null;
                title: string;
                description: string | null;
                duration: number;
                posterUrl: string | null;
                trailerUrl: string | null;
                ageRating: string | null;
                id: number;
            };
        } & {
            id: number;
            startTime: Date;
            movieId: number;
            studioId: number;
            price: number;
        })[];
        _count: {
            seats: number;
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
    }, "showtimes"> & {
        rows: number | null;
        seatsPerRow: number | null;
        movie: {
            trailerEmbedUrl: string | null;
            id: number;
            title: string;
            description: string | null;
            duration: number;
            posterUrl: string | null;
            trailerUrl: string | null;
            category: string | null;
            ageRating: string | null;
        } | null;
        movieTitle: string | null;
        movieTitles: string[];
        screeningTimes: string[];
        startDate: string | Date | null;
        endDate: string | Date | null;
    })[]>;
    findOne(id: number): Promise<Omit<{
        movie: {
            category: string | null;
            title: string;
            description: string | null;
            duration: number;
            posterUrl: string | null;
            trailerUrl: string | null;
            ageRating: string | null;
            id: number;
        } | null;
        cinema: {
            name: string;
            id: number;
            city: string;
            address: string | null;
        };
        showtimes: ({
            movie: {
                category: string | null;
                title: string;
                description: string | null;
                duration: number;
                posterUrl: string | null;
                trailerUrl: string | null;
                ageRating: string | null;
                id: number;
            };
        } & {
            id: number;
            startTime: Date;
            movieId: number;
            studioId: number;
            price: number;
        })[];
        seats: {
            number: number;
            id: number;
            studioId: number;
            row: string;
        }[];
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
    }, "showtimes"> & {
        rows: number | null;
        seatsPerRow: number | null;
        movie: {
            trailerEmbedUrl: string | null;
            id: number;
            title: string;
            description: string | null;
            duration: number;
            posterUrl: string | null;
            trailerUrl: string | null;
            category: string | null;
            ageRating: string | null;
        } | null;
        movieTitle: string | null;
        movieTitles: string[];
        screeningTimes: string[];
        startDate: string | Date | null;
        endDate: string | Date | null;
    }>;
    update(id: number, updateStudioDto: UpdateStudioDto): Promise<Omit<{
        movie: {
            category: string | null;
            title: string;
            description: string | null;
            duration: number;
            posterUrl: string | null;
            trailerUrl: string | null;
            ageRating: string | null;
            id: number;
        } | null;
        cinema: {
            name: string;
            id: number;
            city: string;
            address: string | null;
        };
        showtimes: ({
            movie: {
                category: string | null;
                title: string;
                description: string | null;
                duration: number;
                posterUrl: string | null;
                trailerUrl: string | null;
                ageRating: string | null;
                id: number;
            };
        } & {
            id: number;
            startTime: Date;
            movieId: number;
            studioId: number;
            price: number;
        })[];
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
    }, "showtimes"> & {
        rows: number | null;
        seatsPerRow: number | null;
        movie: {
            trailerEmbedUrl: string | null;
            id: number;
            title: string;
            description: string | null;
            duration: number;
            posterUrl: string | null;
            trailerUrl: string | null;
            category: string | null;
            ageRating: string | null;
        } | null;
        movieTitle: string | null;
        movieTitles: string[];
        screeningTimes: string[];
        startDate: string | Date | null;
        endDate: string | Date | null;
    }>;
    remove(id: number): Promise<{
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
    }>;
}
