export class SupplierCity{
    public value: string

    constructor(value: string){
        this.value = value
    }

    private validate(){
        if(!this.value) throw new Error ("La Ciudad es requerida")
        if(this.value.length<3) throw new Error("Nombre de la ciudad muy corto")    
    
        }
}