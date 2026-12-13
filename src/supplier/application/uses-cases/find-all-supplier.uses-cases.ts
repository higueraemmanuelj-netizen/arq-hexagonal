import { PaginationRequest } from '../../../common/application/dtos/requests/pagination.request';
import { SupplierRespone } from '../dtos/response/supplier.response';
import { SupplierRepositoryPort } from '../../domain/ports/output/supplier-repository.port';
import { PaginationCommand } from '../../../common/domain/commands/pagination.command';
import { PaginationPage } from '../../../common/domain/value-objects/pagination-page';
import { PaginationLimit } from '../../../common/domain/value-objects/pagination-limit';
import { ManagerError } from '../../../common/domain/errors/manager.error';
interface UseCase{
    execute(paginationRequest:PaginationRequest): Promise<SupplierRespone[]| null>
}

export class FindAllSupplierUSeCase implements UseCase{
    constructor(private readonly supplierRepositoryPort: SupplierRepositoryPort){}
    async execute(paginationRequest: PaginationRequest): Promise<SupplierRespone[] | null> {
        const { limit = 10, page = 1 } = paginationRequest;
        const command = new PaginationCommand(
            new PaginationPage(page),
            new PaginationLimit(limit)
        )
        const suppliers = await this.supplierRepositoryPort.findAll(command);

        if(!suppliers) throw ManagerError.notFound("El supplier no existe")
         
       
        return suppliers.map((supplier) => supplier.mapToPrimitive())    

        
    }
}