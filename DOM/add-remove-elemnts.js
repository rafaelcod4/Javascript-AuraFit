let secao = document.getElementsByTagName("section");
let novoParagrafo = document.createElement("p"); //cria um elemento no meu html 
novoParagrafo .textContent = "Wesley Sapatão"; //Poe um conteudo no p
let formularioElemento = document.getElementById("formulario");
let labelElemento = document.getElementById("label")



document.body.appendChild(novoParagrafo); 
formularioElemento.removeChild(labelElemento); //remove o elemento label do formulario
secao[0].appendChild(novoParagrafo)