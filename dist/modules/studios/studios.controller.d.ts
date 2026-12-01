import { StudiosService } from './studios.service';
import { CreateStudioDto } from './dto/create-studio.dto';
import { UpdateStudioDto } from './dto/update-studio.dto';
export declare class StudiosController {
    private readonly studiosService;
    constructor(studiosService: StudiosService);
    create(createStudioDto: CreateStudioDto): Promise<{
        movieTitles: string[];
        id: number;
        name: string;
        cinemaId: number;
        movieTitle: string | null;
        totalCapacity: number;
    }>;
    findAll(cinemaId?: number, movieTitle?: string): Promise<(Omit<{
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
        _count: {
            seats: number;
        };
    } & {
        id: number;
        name: string;
        cinemaId: number;
        movieTitle: string | null;
        totalCapacity: number;
    }, "showtimes"> & {
        movieTitle: string | null;
        movieTitles: string[];
    })[]>;
    findOne(id: number): Promise<Omit<{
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
        seats: {
            number: number;
            id: number;
            studioId: number;
            row: string;
        }[];
    } & {
        id: number;
        name: string;
        cinemaId: number;
        movieTitle: string | null;
        totalCapacity: number;
    }, "showtimes"> & {
        movieTitle: string | null;
        movieTitles: string[];
    }>;
    update(id: number, updateStudioDto: UpdateStudioDto): Promise<Omit<{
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
    }>;
    remove(id: number): Promise<{
        id: number;
        name: string;
        cinemaId: number;
        movieTitle: string | null;
        totalCapacity: number;
    }>;
}
