export class Persona {
    //Para realizar el binding automático,
    //Las propiedades debem llamarse como el JSON

    constructor(
        public IdPersona: number,
        public Nombre: string,
        public Email: string,
        public Edad: number
    ){}
}