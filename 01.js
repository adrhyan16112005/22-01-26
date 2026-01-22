
class Retangulo {
    #altura = null
    #largura = null
    constructor(largura, altura) {
        this.#largura = largura;
        this.#altura = altura;
    }
    get area(){
        return this.#calcularArea();
}
    #calcularArea() {
        return this.#largura * this.#altura;
    }
}

class Quadrado extends Retangulo {
    constructor(lado) {
        super(lado, lado);
        
    }
     calcularArea() {
        return this.largura * this.altura;
    }
}

let ret1 = new Retangulo(10, 5);
console.log("Área do retângulo:", ret1.area);

let quad1 = new Quadrado(4);
console.log("Área do quadrado:", quad1.calcularArea());