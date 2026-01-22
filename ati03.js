class Funcionario {
    constructor(nome, salario) {
        this.nome = nome;
        this.salario = salario;
    }

    calcularSalarioAnual() {
        return this.salario * 12;
    }
}
class Gerente extends Funcionario {
    constructor(nome, salario, departamento) {
        super(nome, salario);
        this.departamento = departamento;
    }

    calcularSalarioAnual() {
        return (this.salario * 12) + 2000;
    }
}
let funcionario = new Funcionario("Carlos", 2000);
let gerente = new Gerente("Ana", 3000, "Financeiro");

console.log("Salário anual do funcionário:", funcionario.calcularSalarioAnual());
console.log("Salário anual do gerente:", gerente.calcularSalarioAnual());
