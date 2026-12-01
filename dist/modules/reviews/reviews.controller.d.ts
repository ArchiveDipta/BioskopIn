import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    create(movieId: number, createReviewDto: CreateReviewDto, req: any): Promise<{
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
    remove(id: number, req: any): Promise<{
        id: number;
        createdAt: Date;
        movieId: number;
        userId: number;
        rating: number;
        comment: string | null;
    }>;
}
