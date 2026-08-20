let display = document.getElementById("display");
let resultado = document.getElementById("display01");
let limpar = document.getElementById("limpar");
let campoTexto = document.getElementById("campoTexto");

display.addEventListener('click', function(event){

    let valorDigitado = campoTexto.value;

    if ( isNaN(valorDigitado) === false){

        if ( valorDigitado.length === 8){

            const url = `https://viacep.com.br/ws/${valorDigitado}/json/`;

            fetch(url)

            .then(function(resposta) {
                return resposta.json()
            })

            .then(function(dados){
                resultado.innerHTML = `cep: ${dados.cep} <br>`
                resultado.innerHTML += `logradouro: ${dados.logradouro}<br>`
                resultado.innerHTML += `Bairro: ${dados.bairro}<br>`
            })
        }
        else{
            alert("CEP ERRADO  O NUMERO DE CARACTERES DEVE SER IGUAL 8");
            limparCampos();

}}else{

    alert("CEP deve ser apenas numeros");  
    limparCampos();
}});

limpar.addEventListener('click', function(event){

    console.log(campoTexto.value);
    campoTexto.value = "";
    console.log(campoTexto.value);
    console.log(resultado.innerHTML);
    resultado.innerHTML = "";
    console.log(resultado.innerHTML);

})

function limparCampos(){
    console.log(campoTexto.value);
    campoTexto.value = "";
    console.log(campoTexto.value);
    console.log(resultado.innerHTML);
    resultado.innerHTML = "";
    console.log(resultado.innerHTML);

}