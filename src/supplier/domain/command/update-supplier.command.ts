import { SupplierAddres } from "../value-objects/supplier-addres";
import { SupplierCity } from "../value-objects/supplier-city";
import { SupplierContactName } from "../value-objects/supplier-contactname";
import { SupplierCounty } from "../value-objects/supplier-country";
import { SupplierID } from "../value-objects/supplier-id";
import { SupplierPhone } from "../value-objects/supplier-phone";
import { SupplierPostalCode } from "../value-objects/supplier-postalcode";
import { SupplierName } from "../value-objects/suppliername";

export class UpdateSupplierCommand{ 
       
    constructor(
        public ID: SupplierID,
        public supplierName: SupplierName,
        public ContactName: SupplierContactName,
        public Addres: SupplierAddres,
        public City: SupplierCity,
        public PostalCode: SupplierPostalCode,
        public County: SupplierCounty,
        public Phone: SupplierPhone
    ){}
}