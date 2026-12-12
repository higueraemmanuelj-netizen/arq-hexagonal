export class CustomerName {

    public value: string;

    constructor (
        value: string,

    ) {
        this.value= value;
        this.validate ();
    }


    private validate (): void {

        if (!this.value) throw new Error ("Nombre del Cliente es requerido")
        if (this.value.length<5) throw new Error ("Nombre del Cliente es invalido")
    }
    }
