/* =====================================
   CONECTA NEGÓCIO
   DASHBOARD.JS
===================================== */



// =====================================
// VERIFICAR USUÁRIO LOGADO
// =====================================


const usuarioLogado =
localStorage.getItem("usuarioLogado");





if(!usuarioLogado){


alert(

"Você precisa entrar na sua conta."

);


window.location.href="login.html";


}






else{


const usuario =
JSON.parse(usuarioLogado);




const nome =
document.getElementById("nomeUsuario");



if(nome){


nome.innerHTML =
usuario.nome;


}




// mostrar informações no console

console.log(
"Usuário conectado:",
usuario
);



}









// =====================================
// BOTÃO SAIR
// =====================================



const sair =
document.getElementById("sair");




if(sair){


sair.addEventListener(
"click",
()=>{



localStorage.removeItem(
"usuarioLogado"
);



window.location.href="index.html";



});


}








// =====================================
// DADOS DO PAINEL
// FUTURA CONEXÃO COM BANCO
// =====================================




function carregarDadosDashboard(){



/*

FUTURO:

Buscar informações da API:

- vendas
- pedidos
- entregas
- comissões
- ganhos


Exemplo:


fetch("API/dashboard")


.then(res=>res.json())


.then(dados=>{


console.log(dados);


});



*/



console.log(
"Dashboard preparado para API"
);



}





carregarDadosDashboard();ok