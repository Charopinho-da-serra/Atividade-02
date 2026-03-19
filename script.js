// TODO: Implemente a função avaliarCandidato() aqui
// Dicas:
// 1. Pegue os valores dos inputs usando getElementById() e .value
// 2. Converta os valores para número usando Number()
// 3. Declare variáveis para armazenar os valores
// 4. Use if/else para verificar os critérios
// 5. Atualize o parágrafo com id="resultado" usando innerHTML
// 6. Adicione a classe apropriada (.apto ou .inapto) usando classList.add()

function avaliarCandidato() {
    let age = document.getElementById("idade").value;
    let fly = document.getElementById("voo").value;
    let grade = document.getElementById("nota").value;

    if(age < 25 || age > 45){
        document.getElementById("resultado").innerHTML="Idade inadequada."; 
        document.getElementById("resultado").classList.add("inapto");
    }
    else if(fly < 1000){
        document.getElementById("resultado").innerHTML="Falta de experiencia."; 
        document.getElementById("resultado").classList.add("inapto");
    }
    else if(grade < 8){
        document.getElementById("resultado").innerHTML="Não bate bem da cabeça."; 
        document.getElementById("resultado").classList.add("inapto");
    }
    else{
        document.getElementById("resultado").innerHTML="Você passou."; 
        document.getElementById("resultado").classList.add("apto");
    }
    
}
