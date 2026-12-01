import { CinemasService } from './cinemas.service';
import { CreateCinemaDto } from './dto/create-cinema.dto';
export declare class CinemasController {
    private readonly cinemasService;
    constructor(cinemasService: CinemasService);
    create(createCinemaDto: CreateCinemaDto): Promise<{
        id: number;
        name: string;
        city: string;
        address: string | null;
    }>;
    findAll(city?: string): Promise<{
        studios: (Omit<{
            showtimes: ({
                movie: {
                    title: string;
                };
            } & {
                id: number;
                startTime: Date;
                movieId: number;
                studioId: number;
                price: number;
            })[];
        } & {
            id: number;
            name: string;
            cinemaId: number;
            movieTitle: string | null;
            totalCapacity: number;
        }, "showtimes"> & {
            movieTitle: string | null;
            movieTitles: string[];
        })[];
        id: number;
        name: string;
        city: string;
        address: string | null;
    }[]>;
    findOne(id: number): Promise<{
        studios: (Omit<{
            showtimes: ({
                movie: {
                    title: string;
                };
            } & {
                id: number;
                startTime: Date;
                movieId: number;
                studioId: number;
                price: number;
            })[];
        } & {
            id: number;
            name: string;
            cinemaId: number;
            movieTitle: string | null;
            totalCapacity: number;
        }, "showtimes"> & {
            movieTitle: string | null;
            movieTitles: string[];
        })[];
        id: number;
        name: string;
        city: string;
        address: string | null;
    } | null>;
    remove(id: number): Promise<{
        id: number;
        name: string;
        city: string;
        address: string | null;
    }>;
}
