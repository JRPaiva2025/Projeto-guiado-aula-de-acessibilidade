document.addEventListener('DOMContentLoaded', function () {
    const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade');
    const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade');
    const aumentaFonteBotao = document.getElementById('aumentar-fonte');
    const diminuiFonteBotao = document.getElementById('diminuir-fonte');
    const toggleContrasteBotao = document.getElementById('toggle-contraste');

    let tamanhoAtualFonte = 1;
    let contrasteAlto = false;

    // Carregar preferências salvas
    const tamanhoSalvo = localStorage.getItem('tamanhoFonte');
    const contrasteSalvo = localStorage.getItem('contrasteAlto');

    if (tamanhoSalvo) {
        tamanhoAtualFonte = parseFloat(tamanhoSalvo);
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
    }

    if (contrasteSalvo === 'true') {
        contrasteAlto = true;
        document.body.classList.add('alto-contraste');
        toggleContrasteBotao.setAttribute('aria-pressed', 'true');
        toggleContrasteBotao.textContent = 'Contraste: Ativado';
    }

    // Menu de acessibilidade
    botaoDeAcessibilidade.addEventListener('click', function () {
        const isExpanded = botaoDeAcessibilidade.getAttribute('aria-expanded') === 'true';
        botaoDeAcessibilidade.setAttribute('aria-expanded', !isExpanded);
        botaoDeAcessibilidade.classList.toggle('rotacao-botao');
        opcoesDeAcessibilidade.classList.toggle('apresenta-lista');
    });

    // Aumentar fonte
    aumentaFonteBotao.addEventListener('click', function () {
        if (tamanhoAtualFonte < 2) {
            tamanhoAtualFonte += 0.1;
            document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
            localStorage.setItem('tamanhoFonte', tamanhoAtualFonte);
            mostrarNotificacao('Fonte aumentada');
        } else {
            mostrarNotificacao('Tamanho máximo de fonte atingido');
        }
    });

    // Diminuir fonte
    diminuiFonteBotao.addEventListener('click', function () {
        if (tamanhoAtualFonte > 0.8) {
            tamanhoAtualFonte -= 0.1;
            document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
            localStorage.setItem('tamanhoFonte', tamanhoAtualFonte);
            mostrarNotificacao('Fonte diminuída');
        } else {
            mostrarNotificacao('Tamanho mínimo de fonte atingido');
        }
    });

    // Toggle contraste alto
    toggleContrasteBotao.addEventListener('click', function () {
        contrasteAlto = !contrasteAlto;
        document.body.classList.toggle('alto-contraste');
        toggleContrasteBotao.setAttribute('aria-pressed', contrasteAlto);
        localStorage.setItem('contrasteAlto', contrasteAlto);
        
        const estado = contrasteAlto ? 'Ativado' : 'Desativado';
        toggleContrasteBotao.textContent = `Contraste: ${estado}`;
        mostrarNotificacao(`Contraste alto ${estado.toLowerCase()}`);
    });

    // Função para mostrar notificação de acessibilidade
    function mostrarNotificacao(mensagem) {
        // Criar elemento de notificação ARIA live region
        let notificacao = document.getElementById('notificacao-acessibilidade');
        
        if (!notificacao) {
            notificacao = document.createElement('div');
            notificacao.id = 'notificacao-acessibilidade';
            notificacao.setAttribute('aria-live', 'polite');
            notificacao.setAttribute('aria-atomic', 'true');
            notificacao.style.position = 'fixed';
            notificacao.style.bottom = '20px';
            notificacao.style.left = '20px';
            notificacao.style.backgroundColor = 'var(--laranja-claro)';
            notificacao.style.color = '#fff';
            notificacao.style.padding = '12px 16px';
            notificacao.style.borderRadius = '6px';
            notificacao.style.zIndex = '2000';
            notificacao.style.maxWidth = '300px';
            notificacao.style.fontSize = '0.95rem';
            document.body.appendChild(notificacao);
        }

        notificacao.textContent = mensagem;
        notificacao.style.display = 'block';

        setTimeout(() => {
            notificacao.style.display = 'none';
        }, 3000);
    }

    // Fechar menu ao clicar fora
    document.addEventListener('click', function (event) {
        if (!event.target.closest('#acessibilidade')) {
            if (botaoDeAcessibilidade.getAttribute('aria-expanded') === 'true') {
                botaoDeAcessibilidade.setAttribute('aria-expanded', 'false');
                botaoDeAcessibilidade.classList.remove('rotacao-botao');
                opcoesDeAcessibilidade.classList.remove('apresenta-lista');
            }
        }
    });

    // Suporte a navegação por teclado no menu
    opcoesDeAcessibilidade.addEventListener('keydown', function (event) {
        const botoes = Array.from(opcoesDeAcessibilidade.querySelectorAll('button'));
        const indiceAtual = botoes.indexOf(event.target);

        if (event.key === 'ArrowDown') {
            event.preventDefault();
            const proximoBotao = botoes[(indiceAtual + 1) % botoes.length];
            proximoBotao.focus();
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            const botaoAnterior = botoes[(indiceAtual - 1 + botoes.length) % botoes.length];
            botaoAnterior.focus();
        }
    });
});