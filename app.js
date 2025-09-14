exibirMensagemInicial();
let listaDeNumeroSorteados = [];
let numeroLimiteSorteio = 20
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1
function exibirTextoNaTela(tag, texto) 
{
let campo = document.querySelector(tag);
campo.innerHTML = texto;
}

function exibirMensagemInicial()
{
exibirTextoNaTela('h1', 'SecretNumber');
exibirTextoNaTela('p', 'Escolha um numero entre 1 e 10');
}


function verificarChute()   
{
    let chute = document.querySelector('input').value;

    console.log(chute == numeroSecreto);
    console.log('O numero Secreto é ' + numeroSecreto);

    if (chute == numeroSecreto) 
    {
      let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        exibirTextoNaTela('h1', 'Boaa!');
        exibirTextoNaTela('p', 'Você acertou o numero secreto com ' + tentativas + ' tentativas parabéns!');
        document.getElementById('reiniciar').removeAttribute('disabled');
        document.getElementById('chutar').setAttribute('disabled', true);
        
    }
    else 
    { 
        if (chute > numeroSecreto) 
        {
         exibirTextoNaTela('p', 'O numero secreto é menor!');
        } else {

         exibirTextoNaTela('p', 'O numero secreto é maior!');
        }
    tentativas++;
    limparCampo()
    }
}

function gerarNumeroAleatorio()
{
let numeroEscolhido = parseInt(Math.random() * numeroLimiteSorteio + 1);
let quantidadeDeElementosNaLista = listaDeNumeroSorteados.length;
if (quantidadeDeElementosNaLista == numeroLimiteSorteio) {

    listaDeNumeroSorteados = [];
}



if (listaDeNumeroSorteados.includes(numeroEscolhido)) 
{
return gerarNumeroAleatorio();
} 
else 
{
listaDeNumeroSorteados.push(numeroEscolhido);
console.log(listaDeNumeroSorteados);
return numeroEscolhido;
}
}

function limparCampo()
{
 let chute = document.querySelector('input');
chute.value = '';

}
 
function reiniciarJogo() 
{
exibirMensagemInicial();
numeroSecreto = gerarNumeroAleatorio();
limparCampo();
tentativas = 1;
document.getElementById('reiniciar').setAttribute('disabled', true);
document.getElementById('chutar').removeAttribute('disabled');
}