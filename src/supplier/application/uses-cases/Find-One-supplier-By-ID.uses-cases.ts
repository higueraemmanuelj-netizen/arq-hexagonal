import { SupplierRespone } from "../dtos/response/supplier.response";
import { SupplierRepositoryPort } from '../../domain/ports/output/supplier-repository.port';
import { SupplierID } from "../../domain/value-objects/supplier-id";
import { ManagerError } from "../../../common/domain/errors/manager.error";
interface UseCase{
    execute(ID: string): Promise<SupplierRespone | null>
}

export class FindOneSupplierByIDUseCase implements UseCase {

    constructor(private readonly supplierRepositoryPort: SupplierRepositoryPort){}
   async execute(ID: string): Promise<SupplierRespone | null> {
    const supplier = await this.supplierRepositoryPort.findOneByID(new SupplierID(ID))

    if(!supplier) throw ManagerError.notFound("EL supplier no existe")
    
    
        return supplier.mapToPrimitive();    




        
    }
}