import { CustomerRepositoryPort } from '../../domain/ports/output/customer-repositoy.port';
import { CustomerID } from '../../domain/value-objects/customer-id';
import { CustomerResponse } from '../dtos/response/customer-response';

interface Usecase {
    execute (customerID: string): Promise <CustomerResponse | null>
}

export class FindOneByIDCustomerUseCase implements Usecase {
    constructor (
        private readonly customerRepositoryPort: CustomerRepositoryPort

    ) {}
   async execute(customerID: string): Promise< CustomerResponse | null> {    
    const customer = await this.customerRepositoryPort.FindOneByID (new CustomerID(customerID));

    if (!customer) throw new Error ("El Cliente no existe")

    return customer.mapToPrimitive ();
    }


    
}





