const dicas = [

"Desligue aparelhos da tomada quando não estiver usando.",

"Use lâmpadas LED.",

"Aproveite a iluminação natural.",

"Evite deixar aparelhos em modo stand-by.",

"Faça manutenção dos equipamentos.",

"Use ar-condicionado apenas quando necessário.",

"Prefira eletrodomésticos com selo Procel."

];

const mensagem = document.getElementById("mensagem");

document.getElementById("btnDica").onclick = function(){

const numero = Math.floor(Math.random()*dicas.length);

mensagem.innerHTML = "<strong>Dica:</strong> " + dicas[numero];

};

document.getElementById("btnSaibaMais").onclick=function(){

alert("A eficiência energética ajuda a economizar dinheiro, preservar recursos naturais e reduzir os impactos ambientais.");

}

document.getElementById("calcular").onclick=function(){

let potencia=document.getElementById("potencia").value;

let horas=document.getElementById("horas").value;

let consumo=(potencia*horas)/1000;

document.getElementById("resultado").innerHTML=

"Consumo diário aproximado: <strong>"+consumo.toFixed(2)+" kWh</strong>";

}