import { CreateCustomerCommand } from '../../commands/create-customer.command';
import { UpdateCustomerCommand } from '../../commands/update-customer.command';
import { Customer } from '../../value-objects/customer';
import { CustomerID } from '../../value-objects/customer-id';
import { PaginationCommand } from '../../../../common/domain/commands/pagination.command';

export abstract class CustomerRepositoryPort {
   
    abstract save (createCustomerCommand: CreateCustomerCommand): Promise <void>;
    abstract update (updateCustomerCommand: UpdateCustomerCommand): Promise <void>;
    abstract delete (customerID: CustomerID): Promise <void>;
    abstract FindOneByID (customerID: CustomerID): Promise <Customer | null>;
    abstract FindAll (paginationCommand: PaginationCommand): Promise <Customer []| null>;
    
}