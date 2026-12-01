// Lista de perguntas do quiz
let perguntas = [
    "Qual é a capital do Brasil?",
    "Qual é o maior planeta do Sistema Solar?",
    "Quantos dias tem uma semana?",
    "Qual animal é conhecido como rei da selva?",
    "Qual é a fórmula química da água?"
];

// Função para embaralhar as perguntas
function embaralharPerguntas(lista) {
    let copia = [...lista];

    for (let i = copia.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

// Iniciar o quiz com perguntas aleatórias
let perguntasAleatorias = embaralharPerguntas(perguntas);

console.log(perguntasAleatorias);
let perguntas = [
    "Qual é a capital do Brasil?",
    "Qual é o maior planeta do Sistema Solar?",
    "Quantos dias tem uma semana?",
    "Qual é o maior animal terrestre?",
    "Qual é a fórmula da água?"
];

function perguntaAleatoria() {
    let indice = Math.floor(Math.random() * perguntas.length);

    return perguntas[indice];
}

console.log(perguntaAleatoria());
export function escolherPergunta(lista) {
    const indice = Math.floor(
        Math.random() * lista.length
    );

    return lista[indice];
}
import { perguntas } from "./perguntas.js";

import { escolherPergunta } from "./aleatoriedade.js";

const pergunta = escolherPergunta(perguntas);

console.log(pergunta.pergunta);
function finalizarQuiz() {
    document.getElementById("tela-final").style.display = "block";
}

function jogarNovamente() {
    pontuacao = 0;
    perguntaAtual = 0;

    document.getElementById("tela-final").style.display = "none";
    document.getElementById("tela-quiz").style.display = "block";

    iniciarQuiz();
}

