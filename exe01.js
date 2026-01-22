class Contador {
    #cont = 0;

    get valor() {
        console.log("Acessando o valor atual");
        return this.#cont;
    }

    incrementa() {
        this.#cont++;
    }
}
const contador1 = new Contador();// erro de sitaxe 
contador1.#cont;
contador1.#cont=(40);// erro de sitaxe 