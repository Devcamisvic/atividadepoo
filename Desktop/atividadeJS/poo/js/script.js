class funcionario{
  #salario;
  constructor(nome, cargo, salario){
    this.nome = nome;
    this.cargo = cargo;
    this.#salario = salario;
  }
  apresentar(){
    console.log("Olá meu nome é $(this.nome) e sou $(this.cargo)")
  }
  calcularbonus(){
    return this.#salario * 0.10;
  }
  versalario(){
    return this.#salario;
  }
  aumentarsalario(valor){
    this.#salario += valor; 
    console.log(`Novo salário de ${this.nome}: R$ ${this.#salario}`);
  }
}

class desenvolvedor extends funcionario{
  constructor(nome, salario, linguagem){
    super(nome, "Desenvolvedor(a)", salario);
    this.linguagem = linguagem;
  }
  apresentar(){ 
    console.log(`Olá, meu nome é ${this.nome}, sou Desenvolvedor(a) especialista em ${this.linguagem}.`); }
  calcularBonus() {
      return this.verSalario() * 0.20;
    }
}

class designer extends funcionario{
  constructor(nome, salario, ferramenta){
    super(nome, "Designer", salario);
    this.ferramenta = ferramenta;
  }
  apresentar(){
    console.log("Olá, meu nome é ${this.nome}, sou Designer e trabalho com ${this.ferramenta}")
  }
  calcularbonus(){
    return this.versalario() * 0.15;
  }
  }

  // Teste do exercicio 1

  const dev1 = new desenvolvedor("Marcella", 1500, "JavaScript"); 
  const des1 = new designer("Victor", 1600, "Figma");

  dev1.apresentar();
  console.log(`Salário Atual: R$ ${dev1.versalario()}`);
  console.log(`Bônus Calculado: R$ ${dev1.calcularbonus()}`);

  des1.apresentar()
  console.log(`Salário Atual: R$ ${des1.versalario()}`);
  console.log(`Bônus Calculado: R$ ${des1.calcularbonus()}`);