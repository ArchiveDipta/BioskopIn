import { PrismaService } from "../../prisma/prisma.service";
import { CheckoutDto } from './dto/checkout-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
export declare class OrdersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private generateBookingCode;
    private createPaymentSession;
    checkout(userId: number, checkoutDto: CheckoutDto): Promise<({
        tickets: ({
            seat: {
                number: number;
                id: number;
                studioId: number;
                row: string;
            };
            showtime: {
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
            };
        } & {
            id: number;
            price: number;
            orderId: number;
            showtimeId: number;
            seatId: number;
        })[];
        foodItems: ({
            foodItem: {
                category: string;
                description: string | null;
                name: string;
                id: number;
                createdAt: Date;
                price: number;
                imageUrl: string | null;
                isAvailable: boolean;
            };
        } & {
            id: number;
            price: number;
            orderId: number;
            foodItemId: number;
            quantity: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        status: import(".prisma/client").$Enums.OrderStatus;
        bookingCode: string;
        totalPrice: number;
        snapToken: string | null;
        paymentUrl: string | null;
        paymentType: string | null;
        paidAt: Date | null;
        isCheckedIn: boolean;
        checkedInAt: Date | null;
    }) | null>;
    simulatePay(orderId: number, user: any): Promise<{
        tickets: ({
            seat: {
                number: number;
                id: number;
                studioId: number;
                row: string;
            };
            showtime: {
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
            };
        } & {
            id: number;
            price: number;
            orderId: number;
            showtimeId: number;
            seatId: number;
        })[];
        foodItems: ({
            foodItem: {
                category: string;
                description: string | null;
                name: string;
                id: number;
                createdAt: Date;
                price: number;
                imageUrl: string | null;
                isAvailable: boolean;
            };
        } & {
            id: number;
            price: number;
            orderId: number;
            foodItemId: number;
            quantity: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        status: import(".prisma/client").$Enums.OrderStatus;
        bookingCode: string;
        totalPrice: number;
        snapToken: string | null;
        paymentUrl: string | null;
        paymentType: string | null;
        paidAt: Date | null;
        isCheckedIn: boolean;
        checkedInAt: Date | null;
    }>;
    handleMidtransWebhook(body: any): Promise<{
        message: string;
        status?: undefined;
    } | {
        message: string;
        status: any;
    }>;
    generateQrCode(orderId: number, user: any): Promise<{
        orderId: number;
        bookingCode: string;
        status: import(".prisma/client").$Enums.OrderStatus;
        isCheckedIn: boolean;
        checkedInAt: Date | null;
        qrCodeDataUrl: string;
        ticketsCount: number;
        movieTitle: string;
    }>;
    verifyTicket(bookingCode: string): Promise<{
        message: string;
        checkedInAt: Date | null;
        order: {
            user: {
                name: string | null;
                id: number;
                email: string | null;
            };
            tickets: ({
                seat: {
                    number: number;
                    id: number;
                    studioId: number;
                    row: string;
                };
                showtime: {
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
                };
            } & {
                id: number;
                price: number;
                orderId: number;
                showtimeId: number;
                seatId: number;
            })[];
            foodItems: ({
                foodItem: {
                    category: string;
                    description: string | null;
                    name: string;
                    id: number;
                    createdAt: Date;
                    price: number;
                    imageUrl: string | null;
                    isAvailable: boolean;
                };
            } & {
                id: number;
                price: number;
                orderId: number;
                foodItemId: number;
                quantity: number;
            })[];
        } & {
            id: number;
            createdAt: Date;
            userId: number;
            status: import(".prisma/client").$Enums.OrderStatus;
            bookingCode: string;
            totalPrice: number;
            snapToken: string | null;
            paymentUrl: string | null;
            paymentType: string | null;
            paidAt: Date | null;
            isCheckedIn: boolean;
            checkedInAt: Date | null;
        };
    }>;
    findAll(): Promise<({
        user: {
            name: string | null;
            id: number;
            email: string | null;
        };
        tickets: ({
            seat: {
                number: number;
                id: number;
                studioId: number;
                row: string;
            };
            showtime: {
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
            };
        } & {
            id: number;
            price: number;
            orderId: number;
            showtimeId: number;
            seatId: number;
        })[];
        foodItems: ({
            foodItem: {
                category: string;
                description: string | null;
                name: string;
                id: number;
                createdAt: Date;
                price: number;
                imageUrl: string | null;
                isAvailable: boolean;
            };
        } & {
            id: number;
            price: number;
            orderId: number;
            foodItemId: number;
            quantity: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        status: import(".prisma/client").$Enums.OrderStatus;
        bookingCode: string;
        totalPrice: number;
        snapToken: string | null;
        paymentUrl: string | null;
        paymentType: string | null;
        paidAt: Date | null;
        isCheckedIn: boolean;
        checkedInAt: Date | null;
    })[]>;
    findMyOrders(userId: number): Promise<({
        tickets: ({
            seat: {
                number: number;
                id: number;
                studioId: number;
                row: string;
            };
            showtime: {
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
            };
        } & {
            id: number;
            price: number;
            orderId: number;
            showtimeId: number;
            seatId: number;
        })[];
        foodItems: ({
            foodItem: {
                category: string;
                description: string | null;
                name: string;
                id: number;
                createdAt: Date;
                price: number;
                imageUrl: string | null;
                isAvailable: boolean;
            };
        } & {
            id: number;
            price: number;
            orderId: number;
            foodItemId: number;
            quantity: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        status: import(".prisma/client").$Enums.OrderStatus;
        bookingCode: string;
        totalPrice: number;
        snapToken: string | null;
        paymentUrl: string | null;
        paymentType: string | null;
        paidAt: Date | null;
        isCheckedIn: boolean;
        checkedInAt: Date | null;
    })[]>;
    findOne(id: number, user: any): Promise<{
        user: {
            name: string | null;
            id: number;
            email: string | null;
        };
        tickets: ({
            seat: {
                number: number;
                id: number;
                studioId: number;
                row: string;
            };
            showtime: {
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
            };
        } & {
            id: number;
            price: number;
            orderId: number;
            showtimeId: number;
            seatId: number;
        })[];
        foodItems: ({
            foodItem: {
                category: string;
                description: string | null;
                name: string;
                id: number;
                createdAt: Date;
                price: number;
                imageUrl: string | null;
                isAvailable: boolean;
            };
        } & {
            id: number;
            price: number;
            orderId: number;
            foodItemId: number;
            quantity: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        status: import(".prisma/client").$Enums.OrderStatus;
        bookingCode: string;
        totalPrice: number;
        snapToken: string | null;
        paymentUrl: string | null;
        paymentType: string | null;
        paidAt: Date | null;
        isCheckedIn: boolean;
        checkedInAt: Date | null;
    }>;
    updateStatus(id: number, updateDto: UpdateOrderStatusDto): Promise<{
        id: number;
        createdAt: Date;
        userId: number;
        status: import(".prisma/client").$Enums.OrderStatus;
        bookingCode: string;
        totalPrice: number;
        snapToken: string | null;
        paymentUrl: string | null;
        paymentType: string | null;
        paidAt: Date | null;
        isCheckedIn: boolean;
        checkedInAt: Date | null;
    }>;
    remove(id: number): Promise<{
        id: number;
        createdAt: Date;
        userId: number;
        status: import(".prisma/client").$Enums.OrderStatus;
        bookingCode: string;
        totalPrice: number;
        snapToken: string | null;
        paymentUrl: string | null;
        paymentType: string | null;
        paidAt: Date | null;
        isCheckedIn: boolean;
        checkedInAt: Date | null;
    }>;
}
