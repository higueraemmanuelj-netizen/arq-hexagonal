export class CustomerCreatedAt {

    public value: Date;

    constructor (
        value: Date,

    ) {
        this.value= value;
        this.validate ();
    }


    private validate (): void {

        if (!this.value) throw new Error ("Fecha de creacion del Cliente es requerido")
        if (this.value instanceof Date) throw new Error ("Fecha de creacion del Cliente es invalido")
    }
    }
