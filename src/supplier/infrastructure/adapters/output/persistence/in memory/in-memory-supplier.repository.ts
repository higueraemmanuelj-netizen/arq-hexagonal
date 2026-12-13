import { boolean } from "joi";
import { PaginationCommand } from "../../../../../../common/domain/commands/pagination.command";
import { CreateSupplierCommand } from "../../../../../domain/command/create-supplier.command";
import { UpdateSupplierCommand } from "../../../../../domain/command/update-supplier.command";
import { SupplierRepositoryPort } from "../../../../../domain/ports/output/supplier-repository.port";
import { Supplier } from '../../../../../domain/value-objects/supplier';
import { SupplierAddres } from "../../../../../domain/value-objects/supplier-addres";
import { SupplierCity } from "../../../../../domain/value-objects/supplier-city";
import { SupplierContactName } from "../../../../../domain/value-objects/supplier-contactname";
import { SupplierCounty } from "../../../../../domain/value-objects/supplier-country";
import { SupplierID } from "../../../../../domain/value-objects/supplier-id";
import { SupplierPhone } from "../../../../../domain/value-objects/supplier-phone";
import { SupplierPostalCode } from "../../../../../domain/value-objects/supplier-postalcode";
import { SupplierName } from "../../../../../domain/value-objects/suppliername";

export class InMemorySupplierRepository implements SupplierRepositoryPort{
    private suppliers: Supplier[] = []
    async save(createSupplierCommand: CreateSupplierCommand): Promise<void> {
        const { supplierName, ContactName, Addres, City, PostalCode, Country, Phone} = createSupplierCommand
        const supplier: Supplier = {
            ID: new SupplierID((this.suppliers.length + 1).toString()),
            supplierName: new SupplierName((supplierName.value)),
            ContactName: new SupplierContactName((ContactName.value)),
            Addres: new SupplierAddres((Addres.value)),
            City: new SupplierCity((City.value)),
            PostalCode: new SupplierPostalCode((PostalCode.value)),
            Country: new SupplierCounty((Country.value)),
            Phone: new SupplierPhone((Phone.value)),
            mapToPrimitive: function (): {
                ID: string, 
                supplierName:string,
                ContactName: string,
                Addres: string,
                City: string,
                PostalCode: string,
                Country: string,
                Phone: string
            
            } { return {
                ID: this.ID.value,
            supplierName: this.supplierName.value,
            ContactName: this.ContactName.value,
            Addres: this.Addres.value,
            City: this.City.value,
            PostalCode: this.PostalCode.value,
            Country: this.Country.value,
            Phone: this.Phone.value
            }
        }
        
    }
    this.suppliers.push(supplier)
    }

    update(updateSupplierCommand: UpdateSupplierCommand): Promise<void> {
        throw new Error("Method not implemented.");
    }
    async delete(ID: SupplierID): Promise<void> {
        this.suppliers = this.suppliers.filter((supplier): boolean => supplier.ID.value !== ID.value)
    }
    async findOneByID(ID: SupplierID): Promise<Supplier | null> {
    return this.suppliers.find((supplier): boolean => supplier.ID.value!== ID.value)??null
    }
   async findAll(paginationCommand: PaginationCommand): Promise<Supplier[] | null> {
    return this.suppliers
    }
}