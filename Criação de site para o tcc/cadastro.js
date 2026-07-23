/* =====================================
   CONECTA NEGÓCIO
   CADASTRO.JS
===================================== */



// =====================================
// ELEMENTOS DO FORMULÁRIO
// =====================================


const perfil = document.getElementById("perfil");

const tituloPerfil = document.getElementById("tituloPerfil");

const formulario = document.getElementById("formCadastro");



const campoEmpreendedor =
document.getElementById("campoEmpreendedor");


const campoEntregador =
document.getElementById("campoEntregador");


const campoAfiliado =
document.getElementById("campoAfiliado");




// =====================================
// ESCONDER CAMPOS EXTRAS INICIALMENTE
// =====================================


campoEmpreendedor.style.display="none";

campoEntregador.style.display="none";

campoAfiliado.style.display="none";






// =====================================
// PEGAR PERFIL PELO LINK
// =====================================


const parametros =
new URLSearchParams(window.location.search);



const perfilURL =
parametros.get("perfil");



if(perfilURL){


perfil.value = perfilURL;


mostrarCampos(perfilURL);



}






// =====================================
// ALTERAÇÃO DO PERFIL
// =====================================


perfil.addEventListener(
"change",
()=>{


mostrarCampos(
perfil.value
);


});






// =====================================
// FUNÇÃO MOSTRAR CAMPOS
// =====================================


function mostrarCampos(tipo){



campoEmpreendedor.style.display="none";

campoEntregador.style.display="none";

campoAfiliado.style.display="none";



if(tipo==="empreendedor"){


campoEmpreendedor.style.display="block";


tituloPerfil.innerHTML =
"Cadastro de Empreendedor 🏪";


}




else if(tipo==="entregador"){


campoEntregador.style.display="block";


tituloPerfil.innerHTML =
"Cadastro de Entregador 🛵";


}




else if(tipo==="afiliado"){


campoAfiliado.style.display="block";


tituloPerfil.innerHTML =
"Cadastro de Afiliado 🤝";


}




else{


tituloPerfil.innerHTML =
"Escolha seu perfil na plataforma";


}


}








// =====================================
// ENVIO DO CADASTRO
// =====================================


formulario.addEventListener(
"submit",
(event)=>{


event.preventDefault();





const usuario = {


nome:
document.getElementById("nome").value,


email:
document.getElementById("email").value,


telefone:
document.getElementById("telefone").value,


senha:
document.getElementById("senha").value,


perfil:
perfil.value,


dataCadastro:
new Date().toLocaleDateString("pt-BR")



};







// =====================================
// ARMAZENAMENTO TEMPORÁRIO
// FUTURA SUBSTITUIÇÃO POR API
// =====================================



localStorage.setItem(

"usuarioConecta",

JSON.stringify(usuario)

);







alert(

"Cadastro realizado com sucesso!"

);





// direciona para login


window.location.href="login.html";





});







// =====================================
// FUTURA CONEXÃO COM BANCO DE DADOS
// =====================================



function enviarParaBanco(usuario){


/*

Exemplo futuro:


fetch("API_DO_SERVIDOR/cadastro",{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(usuario)

})


*/


console.log(
"Dados preparados para API:",
usuario
);



}