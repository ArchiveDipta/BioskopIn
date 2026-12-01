import { PrismaService } from "../../prisma/prisma.service";
import { CreateReviewDto } from './dto/create-review.dto';
export declare class ReviewsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(movieId: number, userId: number, createReviewDto: CreateReviewDto): Promise<{
        user: {
            name: string | null;
            id: number;
            image: string | null;
        };
    } & {
        id: number;
        createdAt: Date;
        movieId: number;
        userId: number;
        rating: number;
        comment: string | null;
    }>;
    findByMovie(movieId: number): Promise<{
        movieId: number;
        movieTitle: string;
        totalReviews: number;
        averageRating: number;
        reviews: ({
            user: {
                name: string | null;
                id: number;
                image: string | null;
            };
        } & {
            id: number;
            createdAt: Date;
            movieId: number;
            userId: number;
            rating: number;
            comment: string | null;
        })[];
    }>;
    remove(id: number, userId: number, role: string): Promise<{
        id: number;
        createdAt: Date;
        movieId: number;
        userId: number;
        rating: number;
        comment: string | null;
    }>;
}
