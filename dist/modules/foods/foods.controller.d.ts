import { FoodsService } from './foods.service';
import { CreateFoodDto } from './dto/create-food.dto';
import { UpdateFoodDto } from './dto/update-food.dto';
export declare class FoodsController {
    private readonly foodsService;
    constructor(foodsService: FoodsService);
    create(createFoodDto: CreateFoodDto): Promise<{
        category: string;
        description: string | null;
        name: string;
        id: number;
        createdAt: Date;
        price: number;
        imageUrl: string | null;
        isAvailable: boolean;
    }>;
    findAll(category?: string): Promise<{
        category: string;
        description: string | null;
        name: string;
        id: number;
        createdAt: Date;
        price: number;
        imageUrl: string | null;
        isAvailable: boolean;
    }[]>;
    findOne(id: number): Promise<{
        category: string;
        description: string | null;
        name: string;
        id: number;
        createdAt: Date;
        price: number;
        imageUrl: string | null;
        isAvailable: boolean;
    }>;
    update(id: number, updateFoodDto: UpdateFoodDto): Promise<{
        category: string;
        description: string | null;
        name: string;
        id: number;
        createdAt: Date;
        price: number;
        imageUrl: string | null;
        isAvailable: boolean;
    }>;
    remove(id: number): Promise<{
        category: string;
        description: string | null;
        name: string;
        id: number;
        createdAt: Date;
        price: number;
        imageUrl: string | null;
        isAvailable: boolean;
    }>;
}
