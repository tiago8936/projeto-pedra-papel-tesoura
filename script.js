const resultado = document.querySelector('.resultado');
const minhaPontuacao = document.getElementById('minhaPontuacao');
const escolhaDaMaquina = document.getElementById('Escolha-da-Maquinam');

let minhaPontuacaoValor = 0;
let pontuacaoMaquinaValor = 0;

const playhumano = (escolha) =>{
    verificarVencedor(escolha, playmaquina());

}

const playmaquina = () =>{
const opcoes = ['pedra', 'papel', 'tesoura'];
const randomNumber = Math.floor(Math.random() * 3);
console.log(randomNumber);
return opcoes[randomNumber];
}

const verificarVencedor = (humano, maquina) => {

    if (humano === maquina) {
        resultado.innerHTML = "Empate!";
    } else if (
        (humano === "pedra" && maquina === "tesoura") ||
        (humano === "papel" && maquina === "pedra") ||
        (humano === "tesoura" && maquina === "papel")
    ) { minhaPontuacaoValor++;
        minhaPontuacao.innerHTML = minhaPontuacaoValor;
        resultado.innerHTML = "Você ganhou!";}
     else {pontuacaoMaquinaValor++ 
    escolhaDaMaquina.innerHTML = pontuacaoMaquinaValor
        resultado.innerHTML = "Você perdeu!";}
     }

