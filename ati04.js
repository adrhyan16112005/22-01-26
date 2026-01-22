class Animal {
    constructor(especie, som) {
        this.especie = especie;
        this.som = som;
    }

    fazerSom() {
        console.log(this.som);
    }
}
class Cachorro extends Animal {
    constructor(cor) {
        super("Cachorro", "au au");
        this.cor = cor;
    }

    fazerSom() {
        console.log("O cachorro " + this.cor + " faz: " + this.som);
    }
}
let cachorro = new Cachorro("preto");

cachorro.fazerSom();
