import { CinemasService } from './cinemas.service';
import { CreateCinemaDto } from './dto/create-cinema.dto';
export declare class CinemasController {
    private readonly cinemasService;
    constructor(cinemasService: CinemasService);
    create(createCinemaDto: CreateCinemaDto): Promise<{
        name: string;
        id: number;
        city: string;
        address: string | null;
    }>;
    findAll(city?: string): Promise<{
        studios: (Omit<{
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
        })[];
        name: string;
        id: number;
        city: string;
        address: string | null;
    }[]>;
    findOne(id: number): Promise<{
        studios: (Omit<{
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
        })[];
        name: string;
        id: number;
        city: string;
        address: string | null;
    } | null>;
    remove(id: number): Promise<{
        name: string;
        id: number;
        city: string;
        address: string | null;
    }>;
}
