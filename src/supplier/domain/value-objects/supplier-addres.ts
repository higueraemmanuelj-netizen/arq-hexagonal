export class SupplierAddres{
    public value: string

    constructor(value: string){
        this.value = value
    }

    private validate(){
        if(!this.value) throw new Error ("La direccion es requerida")
        if(this.value.length<3) throw new Error("Direccion muy corta")    
    
        }
}