/**
 * VARIÁVEIS DE CONFIGUÇÃO (fácil de alterar)
 */

let tamanho = 20; // Tamanho de cada "bloco" da cobra e da comida
let velocidade = 100; // Velocidade do jogo (quanto menor, mais rápido)
let corCobra = 'green'; // Cor da cobra
let corComida = 'red'; // Cor da comida

/**
 * CONFIGURÇÕES INICIAIS DO JOGO
 */
const canvas = document.getElementById('shakeGame'); // pega o elemento canvas do HTML
const ctx = canvas.getContext('2d'); // pega o contexto 2D para desenhar no canvas

let cobra = [{ x: 200 , y: 200 }]; // array que guarda os pedacinhos da cobra, começando com um pedaço no centro
let direcao = { x: 0, y: 0 };  // direção inicial da cobra (parada)
let comida = { x: 0, y: 0 }; // posição da comida
let pontos = 0; // pontuação inicial

criarComida(); // gera a primeira comida
Main(); // inicia o jogo

/** 
 * Game LOOP (A função que roda o jogo infinitamente)
 */
function Main() {
        // se bater na parede ou no próprio corpo, o jogo acaba
        if (verificarGameOver()) {
            alert('Game Over! Sua pontuação: ' + pontos);
            location.reload();
            return;
        }

        // define um atraso para a próxima execução (controla a velocidade do jogo)
        setTimeout(function() {
            limparTela(); // limpa o canvas
            desenharComida(); // desenha a comida
            moverCobra(); // move a cobra

            Main; // chama a si mesma para criar o loop do jogo
        }, velocidade);
    }
   
/**
 * Lógica do movimento
 */
function moverCobra() {
    // cria um novo pedaço da cobra baseado na direção atual
    const novaCabeca = {
        x: cobra[0].x + direcao.x,
        y: cobra[0].y + direcao.y
    };

    //adiciona a nova cabeça no início do array da cobra
    cobra.unshift(novaCabeca);

    // verificar se a cabeça está na mesma posiça que a comida
    if (cobra[0].x === comida.x && cobra[0].y === comida.y) {
        pontos+= 10; // aumenta a pontuação
        criarComida(); // gera uma nova comida
    } else {
        cobra.pop(); // remove o último pedaço da cobra (se não comeu, a cobra não cresce)
    }

}

/**
 * Desenho na tela
 */
function limparTela() {
      ctx.fillStyle = 'black'; //define a cor de fundo
    ctx.fillRect(0, 0, canvas.width, canvas.height); //preenche o canvas com a cor de fundo
}

function desenharCobra() {
    ctx.fillStyle = corCobra;
    // Percorre cada pedaço do array da cobra e deaenha  um quadrad
    cobra.forEach(pedeco => {
        ctx.fillRect(pedeco.x, pedeco.y, tamanhoQuadrodo, tamanhoQuadrodo);
        ctx.strokeStyle = 'darkgreen'; // cor da borda do quadrado
        ctx.strokeRect(pedeco.x, pedeco.y, tamanhoQuadrodo, tamanhoQuadrodo); // desenha a borda do quadrado
    });
}

function desenharComida() {
    ctx.fillStyle = corComida;
    ctx.fillRect(comida.x, comida.y, tamanho, tamanho); // desenha a comida como um quadrado
}  

/**
 * Regra do jogos 
*/

function criarComida() {
    comida.x = Math.floor(Math.random() * (canvas.width / tamanhoQuadrodo)) * tamanhoQuadrodo; // gera uma posição aleatória para a comida no eixo x
    comida.y = Math.floor(Math.random() * (canvas.height / tamanhoQuadrodo)) * tamanhoQuadrodo; // gera uma posição aleatória para a comida no eixo y
}   

function verificarGameOver() {
    // Verifica se a cobra bateu na parede
    const BateuNaParedeEsquerda = cobra[0].x < 0;
    const BateuNaParedeDireita = cobra[0].x >= canvas.width;
    const BateuNaParedeCima = cobra[0].y < 0;
    const BateuNaParedeBaixo = cobra[0].y >= canvas.height;

    let BateuNAProprioCorpo = false;
    // Verifica se a cobra bateu no próprio corpo (comeu a si mesma)
    for (let i = 4; i < cobra.length; i++) {
        if (cobra[i].x === cobra[0].x && cobra[i].y === cobra[0].y) {
            BateuNAProprioCorpo = true;
        }
    }
    
    return BateuNaParedeEsquerda || BateuNaParedeDireita || BateuNaParedeCima || BateuNaParedeBaixo || BateuNAProprioCorpo;
}

/** 
 * Controle do teclado
 * */
window.addEventListener("keydown", event => {
    const tecla = event.key;
    const subindo = direcao.y === -tamanhoQuadrodo; // só pode subir se não estiver descendo
    const descendo = direcao.y === tamanhoQuadrodo; // só pode descer se não estiver subindo
    const esquerda = direcao.x === -tamanhoQuadrodo; // só pode ir para esquerda se não estiver indo para direita
    const direita = direcao.x === tamanhoQuadrodo; // só pode ir para direita se não estiver indo para esquerda 

    // tecla seta esquerda (37) - não pode virar 180 graus direto

    if (tecla === 37 && !direita) {
        direcao = { x: -tamanhoQuadrodo, y: 0 }; // muda a direção para esquerda
    }
    // tecla seta cima (38) 
    if (tecla === 38 && !descendo) {
        direcao = { x: 0, y: -tamanhoQuadrodo }; // muda a direção para cima
    }
    // tecla seta direita (39)
    if (tecla === 39 && !esquerda) {
        direcao = { x: tamanhoQuadrodo, y: 0 }; // muda a direção para direita
    }   
    // tecla seta baixo (40)
    if (tecla === 40 && !subindo) {
        direcao = { x: 0, y: tamanhoQuadrodo }; // muda a direção para baixo
    }       
});
