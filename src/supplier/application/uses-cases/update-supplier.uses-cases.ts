import { SupplierRepositoryPort } from '../../domain/ports/output/supplier-repository.port';
import { SupplierName } from '../../domain/value-objects/suppliername';
import { SupplierContactName } from '../../domain/value-objects/supplier-contactname';
import { SupplierAddres } from '../../domain/value-objects/supplier-addres';
import { SupplierCity } from '../../domain/value-objects/supplier-city';
import { SupplierPostalCode } from '../../domain/value-objects/supplier-postalcode';
import { SupplierCounty } from '../../domain/value-objects/supplier-country';
import { SupplierPhone } from '../../domain/value-objects/supplier-phone';
import { UpdateSupplierCommand } from '../../domain/command/update-supplier.command';
import { UpdateSupplierRequest } from '../dtos/request/update-supplier.request';
import { SupplierID } from '../../domain/value-objects/supplier-id';
interface UseCase{
    execute(updateSupplierRequest:UpdateSupplierRequest): Promise<void>
}

export class UpdateSupplierUsesCases implements UseCase{

    constructor(private readonly supplierRepositoryPort:SupplierRepositoryPort){}


    async execute(updateSupplierRequest: UpdateSupplierRequest): Promise<void> {
        const {ID, supplierName, ContactName, Addres, City, PostalCode, Country, Phone} = updateSupplierRequest;

        const command = new UpdateSupplierCommand(
            new SupplierID(ID),
            new SupplierName(supplierName),
            new SupplierContactName(ContactName),
            new SupplierAddres(Addres),
            new SupplierCity(City),
            new SupplierPostalCode(PostalCode),
            new SupplierCounty(Country),
            new SupplierPhone(Phone)
        );

        return this.supplierRepositoryPort.update(command)
    }
    
}