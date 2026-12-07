import { OrdersService } from './orders.service';
import { CheckoutDto } from './dto/checkout-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { VerifyTicketDto } from './dto/verify-ticket.dto';
import { VerifyPaymentDto } from './dto/verify-payment.dto';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    checkout(checkoutDto: CheckoutDto, files: Express.Multer.File[] | undefined, req: any): Promise<({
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
    uploadPaymentProof(id: number, files: Express.Multer.File[] | undefined, pictureUrl: string | undefined, req: any): Promise<{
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
    payWithProof(id: number, files: Express.Multer.File[] | undefined, pictureUrl: string | undefined, req: any): Promise<{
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
    verifyTicket(verifyDto: VerifyTicketDto): Promise<{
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
    findMyOrders(req: any): Promise<({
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
    getPaymentProof(id: number, req: any): Promise<{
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
    findOne(id: number, req: any): Promise<{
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
    getQrCode(id: number, req: any): Promise<{
        orderId: number;
        bookingCode: string;
        status: "SUCCESS";
        isCheckedIn: boolean;
        checkedInAt: Date | null;
        qrCodeDataUrl: string;
        ticketsCount: number;
        movieTitle: string;
    }>;
    verifyPayment(id: number, verifyDto: VerifyPaymentDto): Promise<{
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
