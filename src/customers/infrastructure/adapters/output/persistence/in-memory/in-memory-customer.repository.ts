import { PaginationCommand } from "../../../../../../common/domain/commands/pagination.command";
import { CreateCustomerCommand } from "../../../../../domain/commands/create-customer.command";
import { UpdateCustomerCommand } from "../../../../../domain/commands/update-customer.command";
import { CustomerRepositoryPort } from "../../../../../domain/ports/output/customer-repositoy.port";
import { Customer } from "../../../../../domain/value-objects/customer";
import { CustomerAddress } from "../../../../../domain/value-objects/customer-address";
import { CustomerCity } from "../../../../../domain/value-objects/customer-city";
import { CustomerContactName } from "../../../../../domain/value-objects/customer-contact-name";
import { CustomerCountry } from "../../../../../domain/value-objects/customer-country";
import { CustomerCreatedAt } from "../../../../../domain/value-objects/customer-createdAt";
import { CustomerID } from "../../../../../domain/value-objects/customer-id";
import { CustomerName } from '../../../../../domain/value-objects/customer-name';
import { CustomerPostalCode } from "../../../../../domain/value-objects/customer-postal-code";

export class InMemoryCustomerRepository implements CustomerRepositoryPort {
    private customers : Customer []= []

    async save(createCustomerCommand: CreateCustomerCommand): Promise<void> {
        const {customerName, contactName, address, city, postalCode, country, createdAt } = createCustomerCommand;
        
            const customer: Customer = {
              id: new CustomerID((this.customers.length + 1).toString()),
              customerName: new CustomerName(customerName.value),
              contactName: new CustomerContactName(contactName.value),
              address: new CustomerAddress(address.value),
              city: new CustomerCity (city.value),
              postalCode: new CustomerPostalCode(postalCode.value),
              country: new CustomerCountry(country.value),
              createdAt: new CustomerCreatedAt(createdAt.value),

              mapToPrimitive: function (): {
                id: string;
                customerName: string;
                contactName: string;
                address: string;
                city: string;
                postalCode: string;
                country: string;
                createdAt: Date;

              } {
                return {
                  id: this.id.value,
                  customerName: this.customerName.value,
                  contactName: this.contactName.value,
                  address: this.address.value,
                  city: this.city.value,
                  postalCode: this.postalCode.value,
                  country: this.country.value,
                  createdAt: this.createdAt.value

                  
                };
              },
            };
        
            this.customers.push (customer);
        
    }
    async update(updateCustomerCommand: UpdateCustomerCommand): Promise<void> {
        throw new Error("Method not implemented.");
    }
    async delete(customerID: CustomerID): Promise<void> {
        this.customers = this.customers.filter ((customer): boolean => customer.id.value !== customerID.value)
  
    }
    async FindOneByID(customerID: CustomerID): Promise<Customer | null> {
        return this.customers.find ((customer): boolean => customer.id.value !== customerID.value)?? null
    }
    async FindAll(paginationCommand: PaginationCommand): Promise<Customer[] | null> {
        return this.customers 
    }

}