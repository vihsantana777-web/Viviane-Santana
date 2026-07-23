/* =====================================
   CONECTA NEGÓCIO - SCRIPT JS
===================================== */



// =====================================
// MENU MOBILE
// =====================================


const header = document.querySelector("header");

const nav = document.querySelector("nav");


const menu = document.createElement("div");


menu.className = "menu-mobile";

menu.innerHTML = "☰";


header.appendChild(menu);



menu.addEventListener("click",()=>{


nav.classList.toggle("mostrar-menu");


});






// =====================================
// ANIMAÇÃO AO ROLAR
// =====================================


const elementos = document.querySelectorAll(
".card, .passo, .plano"
);



elementos.forEach(elemento=>{


elemento.style.opacity="0";

elemento.style.transform="translateY(40px)";

elemento.style.transition="0.6s";


});





function animar(){


elementos.forEach(elemento=>{


const topo =
elemento.getBoundingClientRect().top;



if(topo < window.innerHeight - 80){


elemento.style.opacity="1";

elemento.style.transform="translateY(0)";


}



});


}



window.addEventListener(
"scroll",
animar
);



animar();







// =====================================
// CONTADOR DE ESTATÍSTICAS
// =====================================


const numeros =
document.querySelectorAll(".numeros h2");


let iniciou=false;



function iniciarContador(){



if(iniciou)
return;



const secao =
document.querySelector(".numeros");



const posicao =
secao.getBoundingClientRect().top;



if(posicao < window.innerHeight - 100){



iniciou=true;



numeros.forEach(numero=>{


let valorFinal =
parseInt(
numero.innerText.replace(/\D/g,"")
);



let valorAtual=0;



const intervalo =
setInterval(()=>{


valorAtual += Math.ceil(valorFinal/100);



if(valorAtual>=valorFinal){


valorAtual=valorFinal;


clearInterval(intervalo);


}



numero.innerHTML =
"+"+
valorAtual.toLocaleString("pt-BR");



},20);



});



}


}



window.addEventListener(
"scroll",
iniciarContador
);






// =====================================
// FORMULÁRIO DE CONTATO
// =====================================



const formulario =
document.querySelector("#formContato");



if(formulario){


formulario.addEventListener(
"submit",
(e)=>{


e.preventDefault();



alert(
"Mensagem enviada com sucesso! Nossa equipe entrará em contato."
);



formulario.reset();



});


}







// =====================================
// BOTÃO VOLTAR AO TOPO
// =====================================



const voltarTopo =
document.createElement("button");


voltarTopo.innerHTML="↑";


voltarTopo.className="voltar-topo";


document.body.appendChild(voltarTopo);





window.addEventListener(
"scroll",
()=>{


if(window.scrollY > 400){


voltarTopo.style.display="block";


}else{


voltarTopo.style.display="none";


}


});






voltarTopo.addEventListener(
"click",
()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


});







// =====================================
// MODO ESCURO
// =====================================



const botaoTema =
document.createElement("button");



botaoTema.innerHTML="🌙";


botaoTema.className="tema";



document.body.appendChild(botaoTema);




botaoTema.addEventListener(
"click",
()=>{


document.body.classList.toggle(
"dark-mode"
);



});






// =====================================
// PREPARAÇÃO PARA LOGIN/CADASTRO
// FUTURA CONEXÃO COM BANCO DE DADOS
// =====================================



function cadastrarUsuario(dados){


/*

FUTURA API:

fetch("https://seuservidor.com/cadastro",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(dados)

})


*/


console.log(
"Dados preparados:",
dados
);



}






function loginUsuario(email,senha){


/*

FUTURA API:

fetch("https://seuservidor.com/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email,
senha
})

})


*/


console.log(
"Login:",
email
);



}