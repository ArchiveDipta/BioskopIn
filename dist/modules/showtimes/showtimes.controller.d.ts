import { ShowtimesService } from './showtimes.service';
import { CreateShowtimeDto } from './dto/create-showtime.dto';
import { UpdateShowtimeDto } from './dto/update-showtime.dto';
import { HoldSeatsDto } from './dto/hold-seats.dto';
export declare class ShowtimesController {
    private readonly showtimesService;
    constructor(showtimesService: ShowtimesService);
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
    holdSeats(id: number, holdSeatsDto: HoldSeatsDto, req: any): Promise<{
        message: string;
        showtimeId: number;
        heldSeatIds: number[];
        expiresAt: Date;
    }>;
    findAll(movieId?: number, cinemaId?: number, studioId?: number): Promise<({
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
    getSeats(id: number): Promise<{
        isAvailable: boolean;
        status: "AVAILABLE" | "BOOKED" | "LOCKED" | "HELD_BY_YOU";
        number: number;
        id: number;
        studioId: number;
        row: string;
    }[]>;
    update(id: number, updateShowtimeDto: UpdateShowtimeDto): Promise<{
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
