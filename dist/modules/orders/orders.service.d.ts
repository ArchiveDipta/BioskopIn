import { PrismaService } from "../../prisma/prisma.service";
import { StorageService } from "../storage/storage.service";
import { CheckoutDto } from './dto/checkout-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
export declare class OrdersService {
    private readonly prisma;
    private readonly storageService;
    constructor(prisma: PrismaService, storageService: StorageService);
    private generateBookingCode;
    private resolvePictureUrl;
    checkout(userId: number, checkoutDto: CheckoutDto, file?: Express.Multer.File, baseUrl?: string): Promise<({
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
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        picture: string | null;
        status: import(".prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        bookingCode: string;
        snapToken: string | null;
        paymentUrl: string | null;
        paymentType: string | null;
        paidAt: Date | null;
        isCheckedIn: boolean;
        checkedInAt: Date | null;
    }) | null>;
    uploadPaymentProof(orderId: number, user: any, file?: Express.Multer.File, pictureUrl?: string, baseUrl?: string): Promise<{
        message: string;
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
        } & {
            id: number;
            createdAt: Date;
            userId: number;
            picture: string | null;
            status: import(".prisma/client").$Enums.OrderStatus;
            totalPrice: number;
            bookingCode: string;
            snapToken: string | null;
            paymentUrl: string | null;
            paymentType: string | null;
            paidAt: Date | null;
            isCheckedIn: boolean;
            checkedInAt: Date | null;
        };
    }>;
    getPaymentProof(orderId: number, user: any): Promise<{
        orderId: number;
        bookingCode: string;
        status: import(".prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        picture: string | null;
        paidAt: Date | null;
        createdAt: Date;
        user: {
            name: string | null;
            id: number;
            email: string | null;
        };
    }>;
    findPendingOrders(): Promise<({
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
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        picture: string | null;
        status: import(".prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        bookingCode: string;
        snapToken: string | null;
        paymentUrl: string | null;
        paymentType: string | null;
        paidAt: Date | null;
        isCheckedIn: boolean;
        checkedInAt: Date | null;
    })[]>;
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
        status: "SUCCESS";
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
        } & {
            id: number;
            createdAt: Date;
            userId: number;
            picture: string | null;
            status: import(".prisma/client").$Enums.OrderStatus;
            totalPrice: number;
            bookingCode: string;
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
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        picture: string | null;
        status: import(".prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        bookingCode: string;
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
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        picture: string | null;
        status: import(".prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        bookingCode: string;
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
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        picture: string | null;
        status: import(".prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        bookingCode: string;
        snapToken: string | null;
        paymentUrl: string | null;
        paymentType: string | null;
        paidAt: Date | null;
        isCheckedIn: boolean;
        checkedInAt: Date | null;
    }>;
    updateStatus(id: number, updateDto: UpdateOrderStatusDto): Promise<{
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
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        picture: string | null;
        status: import(".prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        bookingCode: string;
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
        picture: string | null;
        status: import(".prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        bookingCode: string;
        snapToken: string | null;
        paymentUrl: string | null;
        paymentType: string | null;
        paidAt: Date | null;
        isCheckedIn: boolean;
        checkedInAt: Date | null;
    }>;
}
