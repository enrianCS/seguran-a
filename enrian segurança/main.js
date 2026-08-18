const campoSenha = document.querySelector("#campo-senha");

const botaoMenos = document.querySelector("#btn-menos");
const botaoMais = document.querySelector("#btn-mais");

const quantidadeTexto = document.querySelector("#quantidade");

const checkMaiusculas = document.querySelector("#maiusculas");
const checkMinusculas = document.querySelector("#minusculas");
const checkNumeros = document.querySelector("#numeros");
const checkSimbolos = document.querySelector("#simbolos");

const barraForca = document.querySelector("#barra-forca");

const valorEntropia = document.querySelector(".entropia");


let tamanhoSenha = 12;


const letrasMaiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz";

const numeros = "0123456789";

const simbolos = "!@#$%&*()-_=+[]{}<>?";


function gerarSenha(){

    let caracteres = "";


    if(checkMaiusculas.checked){

        caracteres += letrasMaiusculas;

    }


    if(checkMinusculas.checked){

        caracteres += letrasMinusculas;

    }


    if(checkNumeros.checked){

        caracteres += numeros;

    }


    if(checkSimbolos.checked){

        caracteres += simbolos;

    }


    let senha = "";


    for(let i = 0; i < tamanhoSenha; i++){

        let indice = Math.floor(
            Math.random() * caracteres.length
        );

        senha += caracteres[indice];

    }


    campoSenha.value = senha;


    atualizarForca(caracteres.length);

}


function atualizarForca(total){

    let entropia = tamanhoSenha * Math.log2(total);


    barraForca.className = "forca";


    if(entropia < 40){

        barraForca.classList.add("fraca");

    }

    else if(entropia < 70){

        barraForca.classList.add("media");

    }

    else{

        barraForca.classList.add("forte");

    }


    /*
        Cálculo do tempo para descobrir a senha.

        2 ** entropia = quantidade aproximada de combinações.

        100 milhões = quantidade de tentativas por segundo.

        Depois convertemos segundos para dias.
    */


    let tentativas = 2 ** entropia;

    let segundos = tentativas / 100000000;

    let dias = segundos / (60 * 60 * 24);


    if(dias < 1){

        valorEntropia.textContent = "menos de 1 dia";

    }

    else if(dias < 365){

        valorEntropia.textContent =
            Math.floor(dias) + " dias";

    }

    else{

        let anos = dias / 365;

        valorEntropia.textContent =
            Math.floor(anos) + " anos";

    }

}


botaoMais.onclick = function(){

    if(tamanhoSenha < 30){

        tamanhoSenha++;

        quantidadeTexto.textContent = tamanhoSenha;

        gerarSenha();

    }

};


botaoMenos.onclick = function(){

    if(tamanhoSenha > 4){

        tamanhoSenha--;

        quantidadeTexto.textContent = tamanhoSenha;

        gerarSenha();

    }

};


checkMaiusculas.onchange = gerarSenha;

checkMinusculas.onchange = gerarSenha;

checkNumeros.onchange = gerarSenha;

checkSimbolos.onchange = gerarSenha;


gerarSenha();
