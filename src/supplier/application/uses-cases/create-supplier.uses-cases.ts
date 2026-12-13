import { CreateSupplierRequest } from '../dtos/request/create-supplier.request';
import { SupplierRepositoryPort } from '../../domain/ports/output/supplier-repository.port';
import { CreateSupplierCommand } from '../../domain/command/create-supplier.command';
import { SupplierName } from '../../domain/value-objects/suppliername';
import { SupplierContactName } from '../../domain/value-objects/supplier-contactname';
import { SupplierAddres } from '../../domain/value-objects/supplier-addres';
import { SupplierCity } from '../../domain/value-objects/supplier-city';
import { SupplierPostalCode } from '../../domain/value-objects/supplier-postalcode';
import { SupplierCounty } from '../../domain/value-objects/supplier-country';
import { SupplierPhone } from '../../domain/value-objects/supplier-phone';
interface UseCase{
    execute(createSupplierRequest:CreateSupplierRequest): Promise<void>
}

export class CreateSupplierUsesCases implements UseCase{

    constructor(private readonly supplierRepositoryPort:SupplierRepositoryPort){}


    async execute(createSupplierRequest: CreateSupplierRequest): Promise<void> {
        const {supplierName, ContactName, Addres, City, PostalCode, Country, Phone} = createSupplierRequest;

        const command = new CreateSupplierCommand(
            new SupplierName(supplierName),
            new SupplierContactName(ContactName),
            new SupplierAddres(Addres),
            new SupplierCity(City),
            new SupplierPostalCode(PostalCode),
            new SupplierCounty(Country),
            new SupplierPhone(Phone)
        );

        return this.supplierRepositoryPort.save(command)
    }
    
}