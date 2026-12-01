import { PrismaService } from "../../prisma/prisma.service";
import { CreateShowtimeDto } from './dto/create-showtime.dto';
export declare class ShowtimesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createShowtimeDto: CreateShowtimeDto): Promise<{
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
    }>;
    findAll(movieId?: number, studioId?: number, cinemaId?: number): Promise<({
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
    })[]>;
    findOne(id: number): Promise<{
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
    }>;
    holdSeats(showtimeId: number, userId: number, seatIds: number[]): Promise<{
        message: string;
        showtimeId: number;
        heldSeatIds: number[];
        expiresAt: Date;
    }>;
    getSeatsAvailability(showtimeId: number, currentUserId?: number): Promise<{
        isAvailable: boolean;
        status: "AVAILABLE" | "BOOKED" | "LOCKED" | "HELD_BY_YOU";
        number: number;
        id: number;
        studioId: number;
        row: string;
    }[]>;
    update(id: number, updateShowtimeDto: any): Promise<{
        id: number;
        startTime: Date;
        movieId: number;
        studioId: number;
        price: number;
    }>;
    remove(id: number): Promise<{
        id: number;
        startTime: Date;
        movieId: number;
        studioId: number;
        price: number;
    }>;
}
