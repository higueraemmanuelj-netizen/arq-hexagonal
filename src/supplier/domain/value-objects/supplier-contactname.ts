export class SupplierContactName{
    public value: string

    constructor(value: string){
        this.value = value
    }

    private validate(){
        if(!this.value) throw new Error ("El nombre de contacto es requerido")
        if(this.value.length<3) throw new Error("Nombre de contacto muy corto")    
    
        }
}