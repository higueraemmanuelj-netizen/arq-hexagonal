import { CustomerRepositoryPort } from '../../domain/ports/output/customer-repositoy.port';
import { CustomerResponse } from '../dtos/response/customer-response';
import { PaginationCommand } from '../../../common/domain/commands/pagination.command';
import { PaginationRequest } from '../../../common/application/dtos/requests/pagination.request';
import { PaginationPage } from '../../../common/domain/value-objects/pagination-page';
import { PaginationLimit } from '../../../common/domain/value-objects/pagination-limit';

interface Usecase {
    execute (paginationRequest: PaginationRequest): Promise <CustomerResponse [] | null>
}

export class FindAllCustomersUseCase implements Usecase {
    constructor (
        private readonly customerRepositoryPort: CustomerRepositoryPort

    ) {}
   async execute(paginationRequest: PaginationRequest): Promise< CustomerResponse [] | null> {    
    
    const {limit = 10 , page = 1} = paginationRequest;
    const command= new PaginationCommand (
            new PaginationPage(page),
            new PaginationLimit (limit),
    )

    const customers = await this.customerRepositoryPort.FindAll (command);

    if (!customers) throw new Error ("Los clientes no existen")

    return customers.map ((customer)=> customer.mapToPrimitive ());
    }


    
}





