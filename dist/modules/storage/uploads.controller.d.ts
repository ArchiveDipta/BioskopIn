import { StorageService } from './storage.service';
export declare class UploadsController {
    private readonly storageService;
    constructor(storageService: StorageService);
    getFile(filename: string, res: any): Promise<any>;
}
