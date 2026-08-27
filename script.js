// ==========================================
// 1. VARIÁVEIS (Estado do Jogo)
// ==========================================
let pontos = 0;
let placarTimeA = 0;
let placarTimeB = 0;
let bolaEmJogo = true;
let bolaLevantada = false; // Controle que impede atacar sem antes levantar

// ==========================================
// 2. FUNÇÃO DE RODÍZIO (Lógica de Troca)
// ==========================================
function fazerRodizio() {
// Pega os nomes atuais de cada campo na quadra
const p1 = document.getElementById("pos1").value;
const p2 = document.getElementById("pos2").value;
const p3 = document.getElementById("pos3").value;
const p4 = document.getElementById("pos4").value;
const p5 = document.getElementById("pos5").value;
const p6 = document.getElementById("pos6").value;

// Rotação oficial de vôlei (sentido horário)
document.getElementById("pos1").value = p2;
document.getElementById("pos6").value = p1;
document.getElementById("pos5").value = p6;
document.getElementById("pos4").value = p5;
document.getElementById("pos3").value = p4;
document.getElementById("pos2").value = p3;

// Reseta a condição do levantamento no rodízio
bolaLevantada = false;

document.getElementById("resultado").innerHTML =
"🔄 <b>Rotação perfeita!</b> O novo sacador é: <b>" + p2 + "</b>!";
}

// ==========================================
// 3. FUNÇÕES DE AÇÕES DAS JOGADAS (DOM)
// ==========================================
function sacar(time = "A") {
bolaLevantada = false; // Reinicia a sequência de ataque
const sacador = time === "A" ? document.getElementById("pos1").value : "o sacador do Time B";
document.getElementById("resultado").innerHTML = "🏐 <b>Saque flutuante!</b> " + sacador + " colocou a pressão no rally.";
}

function defender() {
document.getElementById("resultado").innerHTML = "👏 <b>Recepção incrível!</b> A bola está viva. Preparem o levantamento.";
}

function tocar(time = "A") {
document.getElementById("resultado").innerHTML = "🤲 <b>Toque preciso!</b> O Time " + time + " manteve o rally no ar.";
}

function manchete(time = "A") {
document.getElementById("resultado").innerHTML = "💥 <b>Manchete firme!</b> O Time " + time + " controlou a recepção.";
}

function levantar(time = "A") {
// Pega o nome do jogador na Posição 3 (Levantador)
const levantador = time === "A" ? document.getElementById("pos3").value : "o levantador do Time B";

// Ativa a permissão para que o ataque ocorra
bolaLevantada = true;

document.getElementById("resultado").innerHTML =
"🎯 <b>Levantamento perfeito</b> de <b>" + levantador + "</b>! Bola pronta para a finalização!";
}

function atacar(time = "A") {
// REGRA DE VALIDAÇÃO: Verifica se houve levantamento prévio
if (!bolaLevantada) {
document.getElementById("resultado").innerHTML =
"⚠️ <b>Ataque bloqueado!</b> Faça o levantamento antes da cortada!";
return; // Interrompe a função
}

// Consome a bola levantada (precisará de outro levantamento no próximo ponto)
bolaLevantada = false;

pontos += time === "A" ? 1 : 0;

document.getElementById("resultado").innerHTML = "🔥 <b>Cortada explosiva!</b> Ponto para o " + (time === "A" ? "Time Corvo" : "Time B") + "!";

registrarPonto(time);
}

function bloquear(time = "A") {
document.getElementById("resultado").innerHTML = "🛡️ <b>Bloqueio de ferro!</b> A muralha do Time " + time + " parou o ataque.";
}

// ==========================================
// 4. REGRAS DE NEGÓCIO E LÓGICA DA PARTIDA
// ==========================================
function registrarPonto(timeVencedor) {
if (!bolaEmJogo) return;

if (timeVencedor === "A") {
placarTimeA++;
console.log("Ponto para o Time A!");
// Faz o rodízio automaticamente ao marcar ponto
fazerRodizio();
} else {
placarTimeB++;
console.log("Ponto para o Time B!");
}

document.getElementById("placar").textContent = placarTimeA;
document.getElementById("placarB").textContent = placarTimeB;

verificarFimDeSet();
}

function verificarFimDeSet() {
if (placarTimeA >= 5) {
console.log("Fim do Set! Time A venceu!");
document.getElementById("resultado").innerHTML = "🏆 Fim do Set! Sua equipe venceu!";
bolaEmJogo = false;
} else if (placarTimeB >= 5) {
console.log("Fim do Set! Time B venceu!");
bolaEmJogo = false;
}
}