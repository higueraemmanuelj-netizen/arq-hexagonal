import { CreateCustomerCommand } from '../../domain/commands/create-customer.command';
import { CustomerRepositoryPort } from '../../domain/ports/output/customer-repositoy.port';
import { CustomerAddress } from '../../domain/value-objects/customer-address';
import { CustomerCity } from '../../domain/value-objects/customer-city';
import { CustomerContactName } from '../../domain/value-objects/customer-contact-name';
import { CustomerCountry } from '../../domain/value-objects/customer-country';
import { CustomerCreatedAt } from '../../domain/value-objects/customer-createdAt';
import { CustomerName } from '../../domain/value-objects/customer-name';
import { CustomerPostalCode } from '../../domain/value-objects/customer-postal-code';
import { CreateCustomerRequest } from '../dtos/request/create-customer.request';

interface Usecase{
    execute (createCustomerRequest: CreateCustomerRequest): Promise <void>
}

export class CreateCustomerUseCase implements Usecase{

    constructor (
            private readonly customerRepositoryPort: CustomerRepositoryPort 
    
         ) {}
        async execute(createCustomerRequest: CreateCustomerRequest): Promise<void> {
            const {customerName, contactName, address,city, postalCode, country, createdAt}= createCustomerRequest;
    
            const command= new CreateCustomerCommand (
                new CustomerName (customerName),
                new CustomerContactName (contactName),
                new CustomerAddress (address),
                new CustomerCity (city),
                new CustomerPostalCode (postalCode),
                new CustomerCountry (country),
                new CustomerCreatedAt (createdAt),
            )
    
    
           return this.customerRepositoryPort.save (command) 
        }
       
    
    }
