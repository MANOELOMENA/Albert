const alberts = [
    {
        nome: "Albert Pé",
        imagem: "./img/albpe.jpeg"
    },

    {
        nome: "Cuidado Mulheres",
        imagem: "./img/cddm.jpeg"
    },

    {
        nome: "Vó Albert",
        imagem: "./img/idosa.jpeg"
    },

    {
        nome: "Albert e sua trupe",
        imagem: "./img/trupe.jpeg"
    },

    {
        nome: "Albet Popo",
        imagem: "./img/mrpopo.jpeg"
    },

    {
        nome: "Zé Pilintra",
        imagem: "./img/pilintra.jpeg"
    },

    {
        nome: "BAKAAAAAAA!!!",
        imagem: "./img/BAKA.jpeg"
    },

    {
        nome: "Albert Bofe",
        imagem: "./img/bofe.jpeg"
    },

    {
        nome: "Albert Semi-Careca",
        imagem: "./img/careca.jpeg"
    },

    {
        nome: "Albert Psicopatico",
        imagem: "./img/Psicopata.jpeg"
    },

    {
        nome: "Gulosinho",
        imagem: "./img/guloso.jpeg"
    },

    {
        nome: "Rei Sapo",
        imagem: "./img/sapo.jpeg"
    },

    {
        nome: "Sasuke",
        imagem: "./img/sasuke.jpeg"
    },

    {
        nome: "Suquinho",
        imagem: "./img/suco.jpeg"
    },

    {
        nome: "Wilson",
        imagem: "./img/wilson.jpeg"
    },


];

let indiceAtual = 0;

const imagemAlbert = document.getElementById("imagemAlbert");
const nomeAlbert = document.getElementById("nomeAlbert");

const anterior = document.getElementById("anterior");
const proximo = document.getElementById("proximo");
const escolher = document.getElementById("escolher");

const overlay = document.getElementById("overlay");
const imagemEscolhida = document.getElementById("imagemEscolhida");
const mensagem = document.getElementById("mensagem");
const fechar = document.getElementById("fechar");


function atualizarAlbert() {

    const albert = alberts[indiceAtual];

    imagemAlbert.src = albert.imagem;
    nomeAlbert.textContent = albert.nome;
}


anterior.addEventListener("click", () => {

    indiceAtual--;

    if (indiceAtual < 0) {
        indiceAtual = alberts.length - 1;
    }

    atualizarAlbert();
});


proximo.addEventListener("click", () => {

    indiceAtual++;

    if (indiceAtual >= alberts.length) {
        indiceAtual = 0;
    }

    atualizarAlbert();
});


escolher.addEventListener("click", () => {

    const albert = alberts[indiceAtual];

    imagemEscolhida.src = albert.imagem;

    mensagem.textContent =
        `Parabéns! Você escolheu o ${albert.nome}!`;

    overlay.style.display = "flex";
});


fechar.addEventListener("click", () => {

    overlay.style.display = "none";

});

const musica = document.getElementById("musica");

document.addEventListener("click", () => {
    musica.play();
}, { once: true });