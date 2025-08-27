document.addEventListener('DOMContentLoaded', () => {

    const articleList = document.getElementById('article-list');
    const articleDisplay = document.querySelector('.article-display');
    const topicLinks = document.querySelectorAll('.main-menu a[data-topic]');
    const subscriberForm = document.getElementById('subscriber-form-element');

    // Mapeia os tópicos para seus respectivos artigos.
    // O JavaScript usará esta estrutura para carregar os links dinamicamente.
    const articlesData = {
        'politica': [
            { title: 'Senado aprova nova lei fiscal', file: 'articles/artigo-politica-1.html' },
            { title: 'Senado aprova nova fdgsdfg sdflei fiscal', file: 'articles/artigo-politica-2.html' },
            { title: 'Senado aprova nova sdfgsdf gsdflei fiscal', file: 'articles/artigo-politica-3.html' },
            { title: 'Mudanças no cenário político e eleitoral', file: 'articles/artigo-politica-4.html' }
        ],
        'economia': [
            { title: 'Bolsa de Valores em alta, apesar da inflação', file: 'articles/artigo-economia-1.html' },
            { title: 'Bolsa de Valores em alta, apesar da inflação', file: 'articles/artigo-economia-2.html' },
            { title: 'Bolsa de Valores em alta, apesar da inflação', file: 'articles/artigo-economia-3.html' },
            { title: 'Bolsa de Valores em alta, apesar da inflação', file: 'articles/artigo-economia-4.html' },
            { title: 'Projeções para o PIB indicam crescimento', file: 'articles/artigo-economia-5.html' }
        ],
        'esportes': [
            { title: 'Seleção vence amistoso com gol no final', file: 'articles/artigo-esportes-1.html' },
            { title: 'Seleção vence amistoso com gol no final', file: 'articles/artigo-esportes-2.html' },
            { title: 'Seleção vence amistoso com gol no final', file: 'articles/artigo-esportes-3.html' },
            { title: 'Seleção vence amistoso com gol no final', file: 'articles/artigo-esportes-4.html' },
            { title: 'Seleção vence amistoso com gol no final', file: 'articles/artigo-esportes-5.html' },
            { title: 'Seleção vence amistoso com gol no final', file: 'articles/artigo-esportes-6.html' },
            { title: 'Seleção vence amistoso com gol no final', file: 'articles/artigo-esportes-7.html' },
            { title: 'Seleção vence amistoso com gol no final', file: 'articles/artigo-esportes-8.html' },
            { title: 'Novo recorde no atletismo quebra marca histórica', file: 'artiarticlesgos/artigo-esportes-9.html' }
        ],
        'tecnologia': [
            { title: 'Lançamento de novo smartphone revoluciona o mercado', file: 'articles/artigo-tecnologia-1.html' },
            { title: 'Lançamento de novo smartphone revoluciona o mercado', file: 'articles/artigo-tecnologia-2.html' },
            { title: 'Lançamento de novo smartphone revoluciona o mercado', file: 'articles/artigo-tecnologia-3.html' },
            { title: 'Lançamento de novo smartphone revoluciona o mercado', file: 'articles/artigo-tecnologia-4.html' },
            { title: 'Inteligência Artificial em alta no mercado', file: 'articles/artigo-tecnologia-5.html' }
        ]
    };

    /**
     * Função para carregar o conteúdo de um arquivo HTML de artigo
     * e exibi-lo na área principal.
     * @param {string} file - O caminho do arquivo HTML do artigo.
     */
    const loadArticleContent = async (file) => {
        try {
            const response = await fetch(file);
            if (!response.ok) {
                throw new Error(`Erro ao carregar o artigo: ${response.statusText}`);
            }
            const html = await response.text();
            articleDisplay.innerHTML = html;
        } catch (error) {
            console.error('Falha ao carregar o artigo:', error);
            articleDisplay.innerHTML = `
                <h2>Artigo não encontrado</h2>
                <p>Ocorreu um erro ao carregar o conteúdo. Por favor, tente novamente.</p>
            `;
        }
    };

    /**
     * Função para popular a barra lateral com os links de artigos de um tópico específico.
     * @param {string} topic - O tópico a ser carregado (ex: 'politica').
     */
    const loadTopicArticles = (topic) => {
        articleList.innerHTML = ''; // Limpa a lista atual
        const articles = articlesData[topic];

        if (articles) {
            articles.forEach(article => {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = '#';
                a.textContent = article.title;
                // Adiciona um evento de clique para carregar o artigo
                a.addEventListener('click', (e) => {
                    e.preventDefault();
                    loadArticleContent(article.file);
                });
                li.appendChild(a);
                articleList.appendChild(li);
            });
        }
    };

    // Adiciona event listeners aos links do menu de navegação
    topicLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const topic = e.target.getAttribute('data-topic');
            loadTopicArticles(topic);
        });
    });

    // Lida com a submissão do formulário de assinantes
    if (subscriberForm) {
        subscriberForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Impede o envio do formulário padrão
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            // Esta é uma simulação de armazenamento.
            // Para um armazenamento real, você precisaria de um servidor (backend).
            // A informação será exibida no console do seu navegador.
            console.log('--- Novo Assinante ---');
            console.log(`Nome: ${name}`);
            console.log(`Email: ${email}`);
            console.log('----------------------');

            alert('Cadastro realizado com sucesso! Verifique o console do navegador.');

            subscriberForm.reset(); // Limpa o formulário
        });
    }

});
