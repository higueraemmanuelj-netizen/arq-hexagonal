export class SupplierCounty{
    public value: string

    constructor(value: string){
        this.value = value
    }

    private validate(){
        if(!this.value) throw new Error ("El pais es requerido")
        if(this.value.length<3) throw new Error("nombre de pais muy corto")    
    
        }
}