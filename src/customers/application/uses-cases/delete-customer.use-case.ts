import { CustomerID } from '../../domain/value-objects/customer-id';
import { CustomerRepositoryPort } from '../../domain/ports/output/customer-repositoy.port';


interface Usecase {
    execute (customerID: string): Promise <void>
}

export class DeleteCustomerUseCase implements Usecase {
    constructor (
        private readonly customerRepositoryPort: CustomerRepositoryPort

    ) {}
   async execute(customerID: string): Promise<void> {
        return this.customerRepositoryPort.delete (new CustomerID(customerID))
    }


    
}