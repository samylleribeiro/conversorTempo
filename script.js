// 1. VERIFICA SE TEM HISTÓRICO SALVO ASSIM QUE A PÁGINA CARREGA
let conversaoTempoSalva = localStorage.getItem("ultimaConversaoTempo");
if (conversaoTempoSalva) {
    document.getElementById("resultado").innerHTML = conversaoTempoSalva;
    document.querySelector('.container-resultado').style.display = 'block';
}

let modoSalvo = localStorage.getItem("modoEscuro");
if (modoSalvo === "ativado") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-noturno").innerText = "☀️";
}

// Força a interface a se ajustar ao modo padrão assim que abre a página
atualizarInterface();

// Verifica o que estava salvo no texto para reaplicar o estilo visual 
if (conversaoTempoSalva) {
    if (conversaoTempoSalva.includes("❌")) {
        estiloErro();
    } 
}

// 2. FUNÇÃO PARA ATUALIZAR A INTERFACE DE ACORDO COM A CONVERSÃO SELECIONADA
function atualizarInterface() {
    // pega o id do select
    let select = document.getElementById("select-conversao").value;
    // pega o id da label
    let label = document.getElementById("label-valor");
    // pega o id do input
    let input = document.getElementById("valor-converter");
    // verifica qual conversão escolhida e atualiza a interface
    if (select === "seg-min") {
        label.innerText = "Segundos (s) para Minutos (min) :";
        input.placeholder = "Converter quantos s?";
    } else if (select === "min-seg") {
        label.innerText = "Minutos (min) para Segundos (s) :";
        input.placeholder = "Converter quantos min?";
    } else if (select === "seg-h") {
        label.innerText = "Segundos (s) para Horas (h) :";
        input.placeholder = "Converter quantos s?";
    } else if (select === "h-seg") {
        label.innerText = "Horas (h) para Segundos (s) :";
        input.placeholder = "Converter quantos h?";
    } else if (select === "min-h") {
        label.innerText = "Minutos (min) para Horas (h) :";
        input.placeholder = "Converter quantos min?";
    } else if (select === "h-min") {
        label.innerText = "Horas (h) para Minutos (min) :";
        input.placeholder = "Converter quantos h?";
    }
}
// 3. FUNÇÃO PARA REALIZAR A CONVERSÃO E EXIBIR O RESULTADO
function converter() {
    // Pega o valor digitado no input
    let valorDigitado = document.getElementById("valor-converter").value.trim();
    // Pega a conversão escolhida (guardando certinho na variável 'conversao')
    let conversao = document.getElementById("select-conversao").value;
    let resultado = document.getElementById("resultado");
    
    // Transforma o valor do input em número
    let numero = Number(valorDigitado);

    // Valida se é número ou se está vazio
    if (valorDigitado === "" || isNaN(numero) || numero < 0) {
        resultado.innerHTML = "Por favor, insira um número válido para fazer a conversão! ❌";
        estiloErro();
        return;
    }

    // Limpa estilo de erro antigo
    document.body.style.backgroundColor = "";
    resultado.style.color = "";

    // Realiza o cálculo com base na conversão selecionada
    if (conversao === "seg-min") {
        // SEGUNDOS PARA MINUTOS -> Divide por 60
        let resultadoConversao = numero / 60;
        // se for um número inteiro, não precisa de casas decimais, mas se for decimal, arredonda para 4 casas
        let conversaoSegMin = parseFloat(resultadoConversao.toFixed(4)); //  ex:1s = 0.0167min
        resultado.innerHTML = `<strong>${numero}s</strong> equivalem a <strong>${conversaoSegMin}min</strong>`;
    } 
    else if (conversao === "min-seg") {
        // MINUTOS PARA SEGUNDOS -> Multiplica por 60
        let resultadoConversao = numero * 60;
        // se for um número inteiro, não precisa de casas decimais, mas se for decimal, arredonda para 2 casas
        let conversaoMinSeg = parseFloat(resultadoConversao.toFixed(2)); 
        resultado.innerHTML = `<strong>${numero}min</strong> equivalem a <strong>${conversaoMinSeg}s</strong>`;
    } else if (conversao === "h-seg") {
        // HORAS PARA SEGUNDOS -> Multiplica por 3600
        let resultadoConversao = numero * 3600;
        // se for um número inteiro, não precisa de casas decimais, mas se for decimal, arredonda para 2 casas
        let conversaoHSeg = parseFloat(resultadoConversao.toFixed(2));
        resultado.innerHTML = `<strong>${numero}h</strong> equivalem a <strong>${conversaoHSeg}s</strong>`;
    } else if (conversao === "seg-h") {
        // SEGUNDOS PARA HORAS -> Divide por 3600
        let resultadoConversao = numero / 3600;
        // se for um número inteiro, não precisa de casas decimais, mas se for decimal, arredonda para 2 casas
        let conversaoSegH = parseFloat(resultadoConversao.toFixed(5)); // ex:1s = 0.00028h
        resultado.innerHTML = `<strong>${numero}s</strong> equivalem a <strong>${conversaoSegH}h</strong>`;
    } else if (conversao === "min-h") {
        // MINUTOS PARA HORAS -> Divide por 60
        let resultadoConversao = numero / 60;
        // se for um número inteiro, não precisa de casas decimais, mas se for decimal, arredonda para 4 casas
        let conversaoMinH = parseFloat(resultadoConversao.toFixed(4)); // ex: 1min = 0.0167h
        resultado.innerHTML = `<strong>${numero}min</strong> equivalem a <strong>${conversaoMinH}h</strong>`;
    } else if (conversao === "h-min") {
        // HORAS PARA MINUTOS -> Multiplica por 60
        let resultadoConversao = numero * 60;
        // se for um número inteiro, não precisa de casas decimais, mas se for decimal, arredonda para 2 casas
        let conversaoHMin = parseFloat(resultadoConversao.toFixed(2)); 
        resultado.innerHTML = `<strong>${numero}h</strong> equivalem a <strong>${conversaoHMin}min</strong>`;
    } 

    // Salva o resultado no localStorage e mostra a caixinha branca de sucesso
    localStorage.setItem("ultimaConversaoTempo", resultado.innerHTML);
    document.querySelector('.container-resultado').style.display = 'block';
}
// funcão auxiliar para o estilo de erro
function estiloErro() {
    let resultado = document.getElementById("resultado");
    if (document.body.classList.contains("dark-mode")) {
        document.body.style.backgroundColor = "#2d1a1a"; 
        resultado.style.color = "#ff8a80"; 
    } else {
        document.body.style.backgroundColor = "#ffebee"; 
        resultado.style.color = "#c62828"; 
    } 
    document.querySelector('.container-resultado').style.display = 'block'; 
    document.getElementById('select-conversao').focus();
}
// 4. FUNÇÃO PARA LIMPAR OS CAMPOS E O RESULTADO
function limpar() {
    // Captura o elemento do resultado para limpar tudo
    let resultado = document.getElementById("resultado");

    document.getElementById("valor-converter").value = "";
    document.getElementById("select-conversao").value = "seg-min"; // Volta para o padrão
    atualizarInterface(); //  Atualiza o label e placeholder de volta para segundos!

    resultado.innerHTML = "";
    document.body.style.backgroundColor = "";
    document.getElementById("resultado").style.color = "";

    document.querySelector('.container-resultado').style.display = 'none';
    
    // Limpa o resultado salvos no localStorage
    localStorage.removeItem("ultimaConversaoTempo");  
    // Foca no primeiro campo para facilitar a digitação
    document.getElementById("select-conversao").focus();
}
// 5. FUNÇÃO PARA TOGGLE DO MODO NOTURNO
function toggleDarkMode() {
    document.body.classList.add("com-transicao");
    document.body.classList.toggle("dark-mode");
    
    let botao = document.getElementById("btn-noturno");   
    let resultado = document.getElementById("resultado");

    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; 
        localStorage.setItem("modoEscuro", "ativado");
        
        if (resultado.innerText.includes("❌")) {
            document.body.style.backgroundColor = "#2d1a1a"; 
            resultado.style.color = "#ff8a80"; 
        } 
    } else {
        botao.innerText = "🌙"; 
        localStorage.setItem("modoEscuro", "desativado");
        
        if (resultado.innerText.includes("❌")) {
            document.body.style.backgroundColor = "#ffebee"; 
            resultado.style.color = "#c62828";            
        } 
    }
}