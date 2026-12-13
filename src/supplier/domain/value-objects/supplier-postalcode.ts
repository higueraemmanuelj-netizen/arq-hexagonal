export class SupplierPostalCode{
    public value: string

    constructor(value: string){
        this.value = value
    }

    private validate(){
        if(!this.value) throw new Error ("El codigo postal es requerido")
        if(this.value.length<3) throw new Error("El codigo postal es muy corto")    
    
        }
}