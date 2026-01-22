class Forma{
    calcularArea(){
        console.log("Area não defenmida para esta formula");
    }
}
class Circulo extends Forma{
constructor(raio){
    this.raio = raio
}
    calcularArea(){
        return Math.PI*this.raio*this.raio
    }
}
class Retangulo extends Forma{
    constructor(largura,comprimento){
        this.largura = largura
        this.comprimento = comprimento
        
    }
    calcularArea(){
        return this.comprimento*this.largura;
    }
}
