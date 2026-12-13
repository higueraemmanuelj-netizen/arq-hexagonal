export class SupplierID{
    public value: string

    constructor(value: string){
        this.value = value
    }

    private validate(){
        if(!this.value) throw new Error ("EL ID es requerido")
        if(this.value.length<3) throw new Error("ID muy corto")    
    
        }
}