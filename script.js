
document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;

// luzes do semaforo
  const redlight = document.getElementById('red');
  const yellowlight = document.getElementById('yellow');
  const greenlight = document.getElementById('green');

  // botões 
  const btniniciar = document.getElementById('iniciar');
  const btnparar = document.getElementById('parar');
  const btngreen = document.getElementById('btngreen');
  const btnyellow = document.getElementById('btnyellow');
  const btnred = document.getElementById('btnred') 

 function apagarTodas() {
    redlight.style.opacity = "0.3"; 
    greenlight.style.opacity = "0.3";
    yellowlight.style.opacity = "0.3";
 }

 function acenderVermelha() {  
    apagarTodas();
    redlight.style.opacity = "1"; 
 }
 function acenderVerde() {  
    apagarTodas();
    greenlight.style.opacity = "1"; 
 }

 function acenderAmarela() {  
    apagarTodas();
    yellowlight.style.opacity = "1"; 
 }

  function parar() {
    clearInterval(meuInterval);
    meuInterval = null;
    apagarTodas();
  }
btniniciar.addEventListener('click',  iniciar);
btnparar.addEventListener('click', parar);
btngreen.addEventListener('click', acenderVerde) ;
btnyellow.addEventListener('click', acenderAmarela);
btnred.addEventListener('click', acenderVermelha);

const cores = ['vermelho', 'amarelo', 'verde'];

  function iniciar() {
    if (meuInterval) return; 
    meuInterval = setInterval(mudarLuz, 2000);
  }


let posicaoAtual = 0;  
let meuInterval = null;

function mudarLuz() {
    if (posicaoAtual === 0) { 
    acenderVermelha()    
    } else if (posicaoAtual === 1) {   
   acenderAmarela()
    } else if (posicaoAtual === 2) {   
   acenderVerde()
    }     
    posicaoAtual = posicaoAtual + 1;
    if (posicaoAtual > 2) {
     posicaoAtual = 0;
    }
};


});
