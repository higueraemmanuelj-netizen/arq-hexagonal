export class CustomerCity {

    public value: string;

    constructor (
        value: string,

    ) {
        this.value= value;
        this.validate ();
    }


    private validate (): void {

        if (!this.value) throw new Error ("Ciudad del Cliente es requerida")
        if (this.value.length<5) throw new Error ("Ciudad del Cliente es invalido")
    }
    }
