export class SupplierPhone{
    public value: string

    constructor(value: string){
        this.value = value
    }

    private validate(){
        if(!this.value) throw new Error ("El numero de telefono es requerido")
        if(this.value.length<3) throw new Error("numero de telefono muy corto")    
    
        }
}