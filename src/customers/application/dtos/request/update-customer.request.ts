export class UpdateCustomerRequest {

    constructor (
        public id: string,
        public customerName: string,
        public contactName: string,
        public address: string,
        public city: string,
        public postalCode: string,
        public country: string,
        public createdAt: Date,
        
    ) {}

    static validate (data: { [key: string]: any}): [string | undefined, UpdateCustomerRequest | undefined] {
        const {id,customerName, contactName, address, city, postalCode, country, createdAt}= data

        if (!id) return ["ID del Cliente es requerido", undefined];
        if (!customerName) return ["Nombre del Cliente es requerido", undefined];
        if (!contactName) return ["Nombre de Contacto del Cliente es requerido", undefined];
        if (!address) return ["Direccion del Cliente es requerido", undefined];
        if (!city) return ["Ciudad del Cliente es requerido", undefined];
        if (!postalCode) return ["Codigo postal del Cliente es requerido", undefined];
        if (!country) return ["Pais del cliente es requerido", undefined];
        if (!createdAt) return ["Fecha es requerida", undefined];


    return [undefined, new UpdateCustomerRequest (id,customerName, contactName, address, city, postalCode, country, createdAt)]
}

}