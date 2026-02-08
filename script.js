const slides = [
  {
    imagem: "img/mylove2.PNG",
    mensagem: "A tua companhia no Discord. Amo ouvir a tua voz, ela me prende de um jeito que eu nem percebo o tempo passar. E toda vez que você abre a webcam, eu me perco… paro tudo só para te admirar. Você não vê, mas eu fico com um sorriso grande olhando"
  },

  {
    imagem: "img/mylove1.PNG",
    mensagem: "Ser a minha streamer e cosplayer favorita"
  },

  {
    imagem: "img/mylove3.PNG",
    mensagem: "Me fazer assistir Barbie"
  },

  {
    imagem: "img/re5her.PNG",
    mensagem: "Zerar o Resident Evil 5 comigo"
  },

  {
    imagem: "img/myfamily.PNG",
    mensagem: "Te assistir jogar The Sims e ver que tu construiu uma familia comigo"
  },
  
  {
    imagem: "img/ela.PNG",
    mensagem: "Os teus olhos que me encantam, os teus lábios..."
  },

  {
    imagem: "img/herStyle.jpeg",
    mensagem: "O seu estilo único"
  },

  {
    imagem: "img/princesa.jpeg",
    mensagem: "Ser a minha princesa!"
  },

  {
    imagem: "img/mylovewithcat.jpeg",
    mensagem: "Você e a sua gata!"
  },

 {
    imagem: "img/maos.jpeg",
    mensagem: "Segurar a tua mão e sentir que estou exatamente onde deveria estar"
  },

  {
    imagem: "img/meandher.PNG",
    mensagem: "Sua companhia faz meu coração bater diferente. Estar ao seu lado me completa de um jeito que eu nem sabia que faltava. No seu abraço, o mundo desacelera; no seu cheiro, eu me perco; e na sua boca, eu encontro tudo o que eu sempre procurei. Você é o meu lugar favorito"
  },

  {
    imagem: "img/kiss.jpeg",
    mensagem: "...e muitos outros motivos pelas quais eu me apaixonei. Meu desejo não é apenas te encontrar, mas de construir uma vida ao teu lado e conquistar tudo. A sua presença me faz feliz. Eu te amo! "
  }
];

let indiceAtual = 0;

function atualizarSlide() {
  document.getElementById("imagem").src = slides[indiceAtual].imagem;
  document.getElementById("mensagem").textContent = slides[indiceAtual].mensagem;
}

function avancar() {
  indiceAtual++;
  if (indiceAtual >= slides.length) {
    indiceAtual = 0;
  }
  atualizarSlide();
}

function voltar() {
  indiceAtual--;
  if (indiceAtual < 0) {
    indiceAtual = slides.length - 1;
  }
  atualizarSlide();
}

function criarCoracao() {
  const container = document.querySelector('.heart-container');
  const heart = document.createElement('div');
  heart.classList.add('heart');
  const size = Math.random() * 15 + 10;
  heart.style.width = size + 'px';
  heart.style.height = size + 'px';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
  container.appendChild(heart);
  heart.addEventListener('animationend', () => {
    heart.remove();
  });
}

setInterval(criarCoracao, 300);

const btnCupom = document.getElementById('btn-cupom');
const btnExtra = document.getElementById('btn-extra');
const cupomContainer = document.getElementById('cupom-container');
const cupomContainerExtra = document.getElementById('cupom-container-extra');
const coletarCupom = document.getElementById('coletar-cupom');
const coletarCupomExtra = document.getElementById('coletar-cupom-extra');
const mainContent = document.getElementById('main-content');

btnCupom.addEventListener('click', () => {
  mainContent.style.display = 'none'; 
  cupomContainer.style.display = 'flex';   
});

coletarCupom.addEventListener('click', () => {
  cupomContainer.style.display = 'none';  
  mainContent.style.display = 'block';   
});

btnExtra.addEventListener('click', () => {
  mainContent.style.display = 'none';    
  cupomContainerExtra.style.display = 'flex'; 
});

coletarCupomExtra.addEventListener('click', () => {
  cupomContainerExtra.style.display = 'none';  
  mainContent.style.display = 'block'; 
});
