class Retangulo {
    constructor(largura, altura) {
        this.largura = largura;
        this.altura = altura;
    }


    calcularArea() {
        return this.largura * this.altura;
    }

   
    calcularPerimetro() {
        return 2 * (this.largura + this.altura);
    }
}


let retangulo = new Retangulo(5, 3);


console.log("Área do retângulo:", retangulo.calcularArea());
console.log("Perímetro do retângulo:", retangulo.calcularPerimetro());
