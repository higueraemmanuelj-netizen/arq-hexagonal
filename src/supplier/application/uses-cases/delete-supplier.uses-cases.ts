import { SupplierID } from "../../domain/value-objects/supplier-id";
import { SupplierRepositoryPort } from '../../domain/ports/output/supplier-repository.port';

interface UseCase{
    execute(ID:string): Promise<void>
}

export class DeleteSupplierUseCase implements UseCase{

    constructor(private readonly supplierRepositoryPort: SupplierRepositoryPort){}
    async execute(ID: string): Promise<void> {
        return this.supplierRepositoryPort.delete(new SupplierID(ID))
    }
}