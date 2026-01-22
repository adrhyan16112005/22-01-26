class Forma {
    calcularArea() {
        return 0;
    }
}
class Circulo extends Forma {
    constructor(raio) {
        super();
        this.raio = raio;
    }

    calcularArea() {
        return Math.PI * this.raio * this.raio;
    }
}
class Triangulo extends Forma {
    constructor(base, altura) {
        super();
        this.base = base;
        this.altura = altura;
    }

    calcularArea() {
        return (this.base * this.altura) / 2;
    }
}


let circulo = new Circulo(5);
let triangulo = new Triangulo(4, 6)
console.log("Área do círculo:", circulo.calcularArea());
console.log("Área do triângulo:", triangulo.calcularArea());
