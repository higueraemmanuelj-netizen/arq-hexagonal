export class SupplierName{
    public value: string

    constructor(value: string){
        this.value = value
    }

    private validate(){
        if(!this.value) throw new Error ("El nombre es requerido")
        if(this.value.length<3) throw new Error("El nombe es muy corto")    
    
        }
}