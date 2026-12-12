export class CustomerContactName {

    public value: string;

    constructor (
        value: string,

    ) {
        this.value= value;
        this.validate ();
    }


    private validate (): void {

        if (!this.value) throw new Error ("Nombre de Contacto del Cliente es requerido")
        if (this.value.length<5) throw new Error ("Nombre de Contacto del Cliente es invalido")
    }
    }
