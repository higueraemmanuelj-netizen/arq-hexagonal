export class UpdateSupplierRequest {
    constructor(
        public ID: string,
        public supplierName: string,
        public ContactName: string,
        public Addres: string,
        public City: string,
        public PostalCode: string,
        public Country: string,
        public Phone: string
    ){  }

    static validate(data: {[key: string]: any}): [string| undefined, UpdateSupplierRequest| undefined]{
        const {ID,supplierName, ContactName, Addres, City, PostalCode,Country, Phone} = data


        if(!ID) return["El ID es requerido",undefined]
        if(!supplierName) return["El nombre es requerido",undefined]
        if(!ContactName) return["El nombre de contacto  es requerido",undefined]
        if(!Addres) return["La direccion es requerida requerida",undefined]
        if(!City) return["La ciudad es  requerida",undefined]
        if(!PostalCode) return["El codigo postal es requerido",undefined]
        if(!Country) return["El pais es requerido",undefined]
        if(!Phone) return["el numero telefonico es requerido",undefined]

        return[undefined, new UpdateSupplierRequest(ID, supplierName, ContactName, Addres, City, PostalCode,Country, Phone)]
    }
}