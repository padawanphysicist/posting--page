// Seletores dos elementos do formulário
const form = document.querySelector('#post-form');
const tituloInput = document.querySelector('#titulo-post');
const conteudoInput = document.querySelector('#conteudo-post');

// Seletores dos elementos de renderização
const tituloRenderizar = document.querySelector('#renderizador-titulo');
const conteudoRenderizar = document.querySelector('#renderizador-conteudo');

// Evento de submissão do formulário
form.addEventListener('submit', (event) => {
    // Previne o comportamento padrão (recarregamento da página)
    event.preventDefault();

    // Montagem do objeto data conforme especificações
    const data = {
        title: tituloInput.value,
        body: conteudoInput.value,
        userId: 1
    };

    // Chamada Fetch para a API
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    .then((response) => response.json())
    .then((json) => {
        console.log('Sucesso ao postar:', json);
        
        // Renderização do retorno do post
        tituloRenderizar.innerHTML = json.title;
        conteudoRenderizar.innerHTML = json.body;

        // Limpar os campos do formulário (opcional, mas boa prática)
        form.reset();
        
        // Alerta de sucesso (feedback visual)
        alert('Post criado com sucesso!');
    })
    .catch((error) => {
        console.error('Erro ao postar:', error);
        alert('Ocorreu um erro ao enviar o post.');
    });
});

// Funcionalidades de Acessibilidade (Bônus baseado no prompt)
const btnIncreaseFont = document.querySelector('#btn-increase-font');
const btnDecreaseFont = document.querySelector('#btn-decrease-font');
const btnHighContrast = document.querySelector('#btn-high-contrast');

let fontSize = 100;

btnIncreaseFont.addEventListener('click', () => {
    fontSize += 10;
    document.body.style.fontSize = `${fontSize}%`;
});

btnDecreaseFont.addEventListener('click', () => {
    if (fontSize > 70) {
        fontSize -= 10;
        document.body.style.fontSize = `${fontSize}%`;
    }
});

btnHighContrast.addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
});
