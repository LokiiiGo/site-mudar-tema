document.addEventListener("DOMContentLoaded", () => {
    const botao = document.getElementById("botao");

    botao.addEventListener("click", () => {
        document.body.classList.toggle('dark-theme');
        document.body.classList.toggle('light-theme');

        if (document.body.classList.contains('dark-theme')) {
            this.textContent = 'Mudar para claro';
            console.log('tema escuro carregado com sucesso');
        } else {
            this.textContent = 'Mudar para escuro';
            console.log('tema claro carregado com sucesso');
        }
    })
})