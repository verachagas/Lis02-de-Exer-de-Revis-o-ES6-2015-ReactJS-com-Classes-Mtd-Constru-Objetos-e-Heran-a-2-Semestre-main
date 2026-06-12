
// =========================
// Exercício 1 - Herança Animal
// =========================

class AnimalBase {
  constructor(nome) {
    this.nome = nome;
  }

  emitirSom() {
    return "Som Genérico";
  }
}

class Cachorro extends AnimalBase {
  emitirSom() {
    return "Latido";
  }
}

const cachorro1 = new Cachorro("Rex");

console.log(cachorro1);
console.log(cachorro1.emitirSom());


// =========================
// Exercício 2 - Funcionário
// =========================

class Funcionario {
  constructor(nome, salario) {
    this.nome = nome;
    this.salario = salario;
  }
}

class Gerente extends Funcionario {
  constructor(nome, salario, departamento) {
    super(nome, salario);
    this.departamento = departamento;
  }
}

const gerente = new Gerente(
  "Maria",
  8000,
  "Financeiro"
);

console.log(gerente);


// =========================
// Exercício 3 - Super()
// =========================

const gerente2 = new Gerente(
  "Carlos",
  10000,
  "TI"
);

console.log(gerente2);


// =========================
// Exercício 4 - Conta Poupança
// =========================

class Conta {
  constructor(titular, saldo) {
    this.titular = titular;
    this.saldo = saldo;
  }
}

class ContaPoupanca extends Conta {
  aplicarJuros() {
    this.saldo += this.saldo * 0.05;
  }
}

const poupanca = new ContaPoupanca(
  "Natalia",
  1000
);

poupanca.aplicarJuros();

console.log(poupanca);


// =========================
// Exercício 5 - Veículo
// =========================

class Veiculo {
  mover() {
    console.log("Veículo em movimento");
  }
}

class Aviao extends Veiculo {
  mover() {
    console.log("O avião está voando");
  }
}

class CarroComum extends Veiculo {
  mover() {
    console.log("O carro está andando");
  }
}

const aviao = new Aviao();
const carroComum = new CarroComum();

aviao.mover();
carroComum.mover();


// =========================
// Exercício 6 - Saque
// =========================

class ContaSegura {
  constructor(saldo) {
    this.saldo = saldo;
  }

  sacar(valor) {
    if (valor > this.saldo) {
      console.log("Saldo insuficiente");
      return;
    }

    this.saldo -= valor;
  }
}

const contaSegura = new ContaSegura(500);

contaSegura.sacar(200);
contaSegura.sacar(400);

console.log(contaSegura);


// =========================
// Exercício 7 - Forma
// =========================

class Forma {
  desenhar() {
    console.log("Desenhando forma");
  }
}

class Circulo extends Forma {
  desenhar() {
    console.log("Desenhando círculo");
  }
}

class Quadrado extends Forma {
  desenhar() {
    console.log("Desenhando quadrado");
  }
}

const circulo = new Circulo();
const quadrado = new Quadrado();

circulo.desenhar();
quadrado.desenhar();


// =========================
// Exercício 8 - Escola
// =========================

class Usuario {
  constructor(nome) {
    this.nome = nome;
  }
}

class Professor extends Usuario {
  lancarNota() {
    console.log(
      `${this.nome} lançou uma nota`
    );
  }
}

class Aluno extends Usuario {
  entregarTrabalho() {
    console.log(
      `${this.nome} entregou um trabalho`
    );
  }
}

const professor = new Professor("João");
const aluno = new Aluno("Ana");

professor.lancarNota();
aluno.entregarTrabalho();


// =========================
// Exercício 9 - Loja Virtual
// =========================

class ItemPedido {
  constructor(quantidade, preco) {
    this.quantidade = quantidade;
    this.preco = preco;
  }

  calcularTotal() {
    return this.quantidade * this.preco;
  }
}

const item = new ItemPedido(
  3,
  50
);

console.log(item);
console.log(
  item.calcularTotal()
);


// =========================
// Exercício 10 - Carro Elétrico
// =========================

class CarroEletrico extends Carro {
  constructor(modelo, bateria) {
    super(modelo);
    this.bateria = bateria;
  }
}

const tesla = new CarroEletrico(
  "Tesla Model 3",
  100
);

tesla.acelerar();

console.log(tesla);