import { SupplierAddres } from "./supplier-addres";
import { SupplierCity } from "./supplier-city";
import { SupplierContactName } from "./supplier-contactname";
import { SupplierCounty } from "./supplier-country";
import { SupplierID } from "./supplier-id";
import { SupplierPhone } from "./supplier-phone";
import { SupplierPostalCode } from "./supplier-postalcode";
import { SupplierName } from "./suppliername";

export class Supplier{

    public ID: SupplierID
    public supplierName: SupplierName
    public ContactName: SupplierContactName
    public Addres: SupplierAddres
    public City: SupplierCity
    public PostalCode: SupplierPostalCode
    public Country: SupplierCounty
    public Phone: SupplierPhone
    

    constructor(ID: SupplierID,
     supplierName: SupplierName,
     ContactName: SupplierContactName,
     Addres: SupplierAddres,
     City: SupplierCity,
     PostalCode: SupplierPostalCode,
     Country: SupplierCounty,
     Phone: SupplierPhone){

        this.ID = ID,
        this.supplierName = supplierName,
        this.ContactName = ContactName,
        this.Addres = Addres,
        this.City = City,
        this.PostalCode = PostalCode,
        this.Country = Country,
        this.Phone = Phone
     }

     public mapToPrimitive(): {ID: string, supplierName:string, ContactName: string, Addres: string, City: string, PostalCode: string, Country: string, Phone: string}{
        return{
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