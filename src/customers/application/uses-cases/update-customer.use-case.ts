import { UpdateCustomerCommand } from '../../domain/commands/update-customer.command';
import { CustomerRepositoryPort } from '../../domain/ports/output/customer-repositoy.port';
import { CustomerAddress } from '../../domain/value-objects/customer-address';
import { CustomerCity } from '../../domain/value-objects/customer-city';
import { CustomerContactName } from '../../domain/value-objects/customer-contact-name';
import { CustomerCountry } from '../../domain/value-objects/customer-country';
import { CustomerCreatedAt } from '../../domain/value-objects/customer-createdAt';
import { CustomerID } from '../../domain/value-objects/customer-id';
import { CustomerName } from '../../domain/value-objects/customer-name';
import { CustomerPostalCode } from '../../domain/value-objects/customer-postal-code';
import { UpdateCustomerRequest } from '../dtos/request/update-customer.request';

interface Usecase{
    execute (updateCustomerRequest: UpdateCustomerRequest): Promise <void>
}

export class UpdateCustomerUseCase implements Usecase{

    constructor (
            private readonly customerRepositoryPort: CustomerRepositoryPort 
    
         ) {}
        async execute(updateCustomerRequest: UpdateCustomerRequest): Promise<void> {
            const {id,customerName, contactName, address, city, postalCode, country, createdAt}= updateCustomerRequest;
    
            const command= new UpdateCustomerCommand (
                new CustomerID (id),
                new CustomerName (customerName),
                new CustomerContactName (contactName),
                new CustomerAddress (address),
                new CustomerCity (city),
                new CustomerPostalCode (postalCode),
                new CustomerCountry (country),
                new CustomerCreatedAt (createdAt),
            )
    
    
           return this.customerRepositoryPort.update(command) 
        }
       
    
    }
