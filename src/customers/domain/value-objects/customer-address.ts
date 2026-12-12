export class CustomerAddress {

    public value: string;

    constructor (
        value: string,

    ) {
        this.value= value;
        this.validate ();
    }


    private validate (): void {

        if (!this.value) throw new Error ("Direccion del Cliente es requerida")
        if (this.value.length<5) throw new Error ("Direccion del Cliente es invalido")
    }
    }
