// 1. Validação de CNH
let idade = 18;

if (idade >= 18) {
  console.log("Pode dirigir");
} else {
  console.log("Não pode dirigir");
}

// 2. Validação de Voto
idade = 35;

if (idade < 16) {
  console.log("Não pode votar");
} else if ((idade >= 16 && idade < 18) || idade >= 70) {
  console.log("Pode votar, mas não é obrigatório");
} else {
  console.log("Voto obrigatório");
}

// 3. Classificação de Faixa Etária (Encadeada com else if)
// 0 a 12: Criança | 13 a 17: Adolescente | 18 a 59: Adulto | 60+: Idoso
idade = 10;

if (idade <= 12) {
  console.log("É criança");
} else if (idade <= 17) {
  console.log("É adolescente");
} else if (idade <= 59) {
  console.log("É adulto");
} else {
  console.log("É idoso");
}

// 4. Entrada na Festa (Permissão por idade ou acompanhante)
idade = 11;
let acompanhante = false;

if (idade >= 18 || acompanhante) {
  console.log("Pode entrar");
} else {
  console.log("Não pode entrar");
}

// 5. Entrada na Festa (Permissão por nome)
let nome = "Ana";

if (nome === "maria" || nome === "Ana") {
  console.log("Pode entrar na festa");
} else {
  console.log("Não pode entrar");
}

// 6. Dia da Semana (Switch)
let dia = 4;

switch (dia) {
  case 1:
    console.log("Domingo");
    break;
  case 2:
    console.log("Segunda-Feira");
    break;
  case 3:
    console.log("Terça-Feira");
    break;
  case 4:
    console.log("Quarta-Feira");
    break;
  case 5:
    console.log("Quinta-Feira");
    break;
  case 6:
    console.log("Sexta-Feira");
    break;
  case 7:
    console.log("Sábado");
    break;
  default:
    console.log("Dia inválido");
    break;
}




