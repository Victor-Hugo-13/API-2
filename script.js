function enviar() {
    // 1. Pega os valores dos inputs
    const nome = document.getElementById("nome").value;
    const idade = document.getElementById("idade").value;
    const curso = document.getElementById("curso").value;

    // Validação simples para não enviar campos vazios
    if (!nome || !idade || !curso) {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    const dados = {
        nome: nome,
        idade: idade,
        curso: curso
    };

    // 2. Substitua o texto abaixo pela URL que você copiou do botão "Implantar"
    const urlAPI = "https://script.google.com/macros/s/AKfycbx7wew5Q3I1LMbSA3rDxagf1W4tM0VtBHmCOp6rSWBwWPKMvPKrTsFLbnQJ_ASkho3G/exec";

    fetch(urlAPI, {
        method: "POST",
        mode: "no-cors", // Essencial para evitar erros de CORS
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    })
    .then(() => {
        // Como usamos 'no-cors', o JS não consegue ler a resposta do Google,
        // mas se não der erro, significa que os dados foram enviados!
        alert("Dados enviados com sucesso para a planilha!");
        
        // Limpa o formulário após enviar
        document.getElementById("nome").value = "";
        document.getElementById("idade").value = "";
        document.getElementById("curso").value = "";
    })
    .catch(erro => {
        console.error("Erro ao enviar:", erro);
        alert("Erro ao conectar com a API.");
    });
}