export class CreateSupplierRequest {
    constructor(
        public supplierName: string,
        public ContactName: string,
        public Addres: string,
        public City: string,
        public PostalCode: string,
        public Country: string,
        public Phone: string
    ){  }

    static validate(data: {[key: string]: any}): [string| undefined, CreateSupplierRequest| undefined]{
        const {supplierName, ContactName, Addres, City, PostalCode,Country, Phone} = data

        if(!supplierName) return["El nombre es requerido",undefined]
        if(!ContactName) return["El nombre de contacto  es requerido",undefined]
        if(!Addres) return["La direccion es requerida requerida",undefined]
        if(!City) return["La ciudad es  requerida",undefined]
        if(!PostalCode) return["El codigo postal es requerido",undefined]
        if(!Country) return["El pais es requerido",undefined]
        if(!Phone) return["el numero telefonico es requerido",undefined]

        return[undefined, new CreateSupplierRequest(supplierName, ContactName, Addres, City, PostalCode,Country, Phone)]
    }
}