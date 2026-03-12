let tamanho = 20; 
let velocidade = 100; 
let corCobra = 'green'; 
let corComida = 'red'; 

const canvas = document.getElementById('shakegame'); // Corrigido
const ctx = canvas.getContext('2d'); 

let cobra = [{ x: 200 , y: 200 }]; 
let direcao = { x: 0, y: 0 };  
let comida = { x: 0, y: 0 }; 
let pontos = 0; 

criarComida(); 
Main(); 

function Main() {
    if (verificarGameOver()) {
        alert('Game Over! Sua pontuação: ' + pontos);
        location.reload();
        return;
    }

    setTimeout(function() {
        limparTela(); 
        desenharComida(); 
        moverCobra(); 
        desenharCobra(); // Adicionado
        Main(); // Corrigido
    }, velocidade);
}

function moverCobra() {
    const novaCabeca = { x: cobra[0].x + direcao.x, y: cobra[0].y + direcao.y };
    cobra.unshift(novaCabeca);
    if (cobra[0].x === comida.x && cobra[0].y === comida.y) {
        pontos += 10; 
        criarComida(); 
    } else {
        cobra.pop(); 
    }
}

function limparTela() { // Corrigido
    ctx.fillStyle = 'black'; 
    ctx.fillRect(0, 0, canvas.width, canvas.height); 
}

function desenharCobra() {
    ctx.fillStyle = corCobra;
    cobra.forEach(pedaco => {
        ctx.fillRect(pedaco.x, pedaco.y, tamanho, tamanho); // Corrigido
        ctx.strokeStyle = 'darkgreen'; 
        ctx.strokeRect(pedaco.x, pedaco.y, tamanho, tamanho); 
    });
}

function desenharComida() {
    ctx.fillStyle = corComida;
    ctx.fillRect(comida.x, comida.y, tamanho, tamanho); 
}  

function criarComida() {
    comida.x = Math.floor(Math.random() * (canvas.width / tamanho)) * tamanho; 
    comida.y = Math.floor(Math.random() * (canvas.height / tamanho)) * tamanho; 
}   

function verificarGameOver() {
    const bateuParede = cobra[0].x < 0 || cobra[0].x >= canvas.width || cobra[0].y < 0 || cobra[0].y >= canvas.height;
    let bateuCorpo = false;
    for (let i = 4; i < cobra.length; i++) {
        if (cobra[i].x === cobra[0].x && cobra[i].y === cobra[0].y) bateuCorpo = true;
    }
    return bateuParede || bateuCorpo;
}

window.addEventListener("keydown", event => {
    const tecla = event.key;
    if (tecla === "ArrowLeft" && direcao.x === 0) direcao = { x: -tamanho, y: 0 };
    if (tecla === "ArrowUp" && direcao.y === 0) direcao = { x: 0, y: -tamanho };
    if (tecla === "ArrowRight" && direcao.x === 0) direcao = { x: tamanho, y: 0 };
    if (tecla === "ArrowDown" && direcao.y === 0) direcao = { x: 0, y: tamanho };
});