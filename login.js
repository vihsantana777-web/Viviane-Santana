/* =====================================
   CONECTA NEGÓCIO
   LOGIN.JS
===================================== */



// =====================================
// FORMULÁRIO DE LOGIN
// =====================================


const formularioLogin =
document.getElementById("formLogin");





formularioLogin.addEventListener(
"submit",
(event)=>{


event.preventDefault();





const emailDigitado =
document.getElementById("emailLogin").value;



const senhaDigitada =
document.getElementById("senhaLogin").value;







// =====================================
// BUSCAR USUÁRIO LOCAL
// FUTURA TROCA POR BANCO DE DADOS
// =====================================



const usuarioSalvo =
localStorage.getItem("usuarioConecta");





if(!usuarioSalvo){


alert(

"Nenhum cadastro encontrado. Crie uma conta primeiro."

);


return;


}







const usuario =
JSON.parse(usuarioSalvo);








// =====================================
// VALIDAR LOGIN
// =====================================



if(

emailDigitado === usuario.email &&

senhaDigitada === usuario.senha

){





alert(

"Login realizado com sucesso!"

);






// salvar sessão temporária


localStorage.setItem(

"usuarioLogado",

JSON.stringify(usuario)

);







// =====================================
// DIRECIONAMENTO POR PERFIL
// =====================================



if(usuario.perfil === "empreendedor"){



window.location.href =
"empreendedor.html";



}




else if(usuario.perfil === "entregador"){



window.location.href =
"entregador.html";



}




else if(usuario.perfil === "afiliado"){



window.location.href =
"afiliado.html";



}




else{


window.location.href =
"dashboard.html";


}





}






else{



alert(

"E-mail ou senha incorretos."

);



}




});









// =====================================
// FUTURA AUTENTICAÇÃO COM API
// =====================================



function loginAPI(email,senha){



/*



fetch("API_DO_SERVIDOR/login",{


method:"POST",


headers:{


"Content-Type":"application/json"


},


body:JSON.stringify({

email:email,

senha:senha

})


})


.then(res=>res.json())


.then(dados=>{


console.log(dados);


});





*/



}