// Proteção contra inicializações duplicadas do Monaco/require
// Mantém uma referência global segura para o editor e os "arquivos" virtuais
var editor = window.__vscodemod_editor || null;
var currentFile = 'index.html';
var currentView = 'explorer'; // 'explorer' ou 'source-control'
var selectedLibraries = {
    react: false,
    vue: false,
    svelte: false,
    tailwind: false,
    bootstrap: false,
    threejs: false
};

// Sistema de versionamento (Source Control)
var versionHistory = [];

// Sistema de Extensões
var installedExtensions = [];
var availableExtensions = [
    {
        id: 'prettier',
        name: 'Prettier - Code formatter',
        version: '1.0.0',
        description: 'Formata seu código automaticamente com Prettier. Suporta HTML, CSS e JavaScript.',
        author: 'Prettier Team',
        icon: 'codicon-symbol-color'
    },
    {
        id: 'emmet',
        name: 'Emmet',
        version: '1.0.0',
        description: 'Atalhos poderosos para escrever HTML e CSS mais rápido. Ex: div.container>ul>li*3',
        author: 'Emmet Team',
        icon: 'codicon-zap'
    },
    {
        id: 'color-picker',
        name: 'Color Picker',
        version: '1.0.0',
        description: 'Seletor de cores visual para CSS. Clique em valores de cor no código.',
        author: 'Mobstudio',
        icon: 'codicon-symbol-color'
    },
    {
        id: 'code-snippets',
        name: 'Code Snippets',
        version: '1.0.0',
        description: 'Snippets úteis para HTML, CSS e JavaScript. Digite "html5" ou "css-reset" e pressione Tab.',
        author: 'Mobstudio',
        icon: 'codicon-symbol-snippet'
    },
    {
        id: 'minify',
        name: 'Minify Code',
        version: '1.0.0',
        description: 'Minifica HTML, CSS e JavaScript para produção. Remove espaços e quebras de linha.',
        author: 'Mobstudio',
        icon: 'codicon-compress'
    },
    {
        id: 'beautify',
        name: 'Beautify Code',
        version: '1.0.0',
        description: 'Formata e organiza seu código de forma legível. Indenta e organiza a estrutura.',
        author: 'Mobstudio',
        icon: 'codicon-symbol-method'
    },
    {
        id: 'live-preview',
        name: 'Live Preview (Auto-Save)',
        version: '1.0.0',
        description: 'Salva arquivos automaticamente enquanto você digita. Não executa preview automaticamente para não atrapalhar.',
        author: 'Mobstudio',
        icon: 'codicon-eye'
    },
    {
        id: 'code-comments',
        name: 'Smart Comments',
        version: '1.0.0',
        description: 'Adiciona comentários inteligentes. Use Ctrl+/ para comentar/descomentar linhas.',
        author: 'Mobstudio',
        icon: 'codicon-comment'
    }
];

// Função para gerar HTML inicial baseado nas bibliotecas selecionadas
function generateInitialHTML(libraries) {
    var cdnLinks = '';
    var scripts = '';

    // React
    if (libraries.react) {
        cdnLinks += '    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>\n';
        cdnLinks += '    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>\n';
        cdnLinks += '    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>\n';
    }

    // Vue
    if (libraries.vue) {
        cdnLinks += '    <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>\n';
    }

    // Svelte
    if (libraries.svelte) {
        cdnLinks += '    <script src="https://unpkg.com/svelte@4/index.mjs" type="module"></script>\n';
    }

    // Tailwind CSS
    if (libraries.tailwind) {
        cdnLinks += '    <script src="https://cdn.tailwindcss.com"></script>\n';
    }

    // Bootstrap
    if (libraries.bootstrap) {
        cdnLinks += '    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">\n';
        cdnLinks += '    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>\n';
    }

    // Three.js
    if (libraries.threejs) {
        cdnLinks += '    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>\n';
    }

    var html = `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Meu Projeto Web</title>
    <link rel="stylesheet" href="style.css" />
${cdnLinks}
  </head>
  <body>
    <header>
      <h1>Bem-vindo ao Meu Projeto</h1>
      <nav>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#sobre">Sobre</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
      </nav>
    </header>

    <main>
      <section id="home">
        <h2>Seção Principal</h2>
        <p>Este é um projeto HTML completo e funcional!</p>
        <button id="btnClick">Clique Aqui</button>
        <p id="mensagem"></p>
      </section>

      <section id="sobre">
        <h2>Sobre</h2>
        <p>Edite este arquivo HTML, o style.css e o script.js para personalizar seu projeto.</p>
      </section>

      <section id="contato">
        <h2>Contato</h2>
        <form id="formContato">
          <input type="text" id="nome" placeholder="Seu nome" required />
          <input type="email" id="email" placeholder="Seu email" required />
          <textarea id="mensagemForm" placeholder="Sua mensagem" required></textarea>
          <button type="submit">Enviar</button>
        </form>
      </section>
    </main>

    <div id="app"></div>

    <footer>
      <p>&copy; 2024 Meu Projeto Web. Todos os direitos reservados.</p>
    </footer>

    <script src="script.js"></script>
  </body>
</html>`;
    
    return html;
}

// Função para gerar JavaScript inicial baseado nas bibliotecas selecionadas
function generateInitialJS(libraries) {
    var code = '';
    
    // Prioridade: React > Vue > Svelte (apenas um framework JS por vez)
    // Three.js pode ser combinado com qualquer um

    if (libraries.react) {
        code += `// Exemplo React
(function() {
    'use strict';
    
    function initReact() {
        try {
            if (typeof React === 'undefined' || typeof ReactDOM === 'undefined') {
                console.warn('React não está carregado. Verifique se os CDNs estão incluídos no HTML.');
                return;
            }
            
            var useState = React.useState;
            var container = document.getElementById('app');
            
            if (!container) {
                console.warn('Elemento #app não encontrado para React.');
                return;
            }
            
            function App() {
                var state = useState(0);
                var count = state[0];
                var setCount = state[1];
                
                return React.createElement('div', null,
                    React.createElement('h2', null, 'Contador: ', count),
                    React.createElement('button', {
                        onClick: function() { setCount(count + 1); }
                    }, 'Incrementar')
                );
            }
            
            if (ReactDOM.createRoot) {
                var root = ReactDOM.createRoot(container);
                root.render(React.createElement(App));
            } else if (ReactDOM.render) {
                ReactDOM.render(React.createElement(App), container);
            }
        } catch (e) {
            console.error('Erro ao inicializar React:', e);
        }
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initReact);
    } else {
        initReact();
    }
})();
`;
    } else if (libraries.vue) {
        code += `// Exemplo Vue.js
(function() {
    'use strict';
    
    function initVue() {
        try {
            if (typeof Vue === 'undefined') {
                console.warn('Vue não está carregado. Verifique se o CDN está incluído no HTML.');
                return;
            }
            
            var container = document.getElementById('app');
            if (!container) {
                console.warn('Elemento #app não encontrado para Vue.');
                return;
            }
            
            if (Vue.createApp) {
                Vue.createApp({
                    data: function() {
                        return {
                            message: 'Olá Vue!'
                        };
                    }
                }).mount('#app');
            }
        } catch (e) {
            console.error('Erro ao inicializar Vue:', e);
        }
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initVue);
    } else {
        initVue();
    }
})();
`;
    } else if (libraries.svelte) {
        code += `// Exemplo Svelte (requer compilação, use React ou Vue para desenvolvimento direto no navegador)
(function() {
    'use strict';
    console.log('Svelte requer compilação. Use React ou Vue para desenvolvimento direto.');
})();
`;
    }

    // Three.js pode ser adicionado separadamente (não conflita)
    if (libraries.threejs) {
        code += `// Exemplo Three.js
(function() {
    'use strict';
    
    function initThree() {
        try {
            if (typeof THREE === 'undefined') {
                console.warn('Three.js não está carregado. Verifique se o CDN está incluído no HTML.');
                return;
            }
            
            var container = document.getElementById('app') || document.body;
            if (!container) {
                console.warn('Container não encontrado para Three.js.');
                return;
            }
            
            var scene = new THREE.Scene();
            var camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            var renderer = new THREE.WebGLRenderer();
            renderer.setSize(window.innerWidth, window.innerHeight);
            
            container.appendChild(renderer.domElement);
            
            var geometry = new THREE.BoxGeometry();
            var material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
            var cube = new THREE.Mesh(geometry, material);
            scene.add(cube);
            
            camera.position.z = 5;
            
            function animate() {
                requestAnimationFrame(animate);
                cube.rotation.x += 0.01;
                cube.rotation.y += 0.01;
                renderer.render(scene, camera);
            }
            animate();
        } catch (error) {
            console.error('Erro ao inicializar Three.js:', error);
        }
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initThree);
    } else {
        initThree();
    }
})();
`;
    }

    // Código base sempre adicionado (funcionalidades do site)
    // Usa função auto-executável para evitar conflitos
    code += `// Código base do site
(function() {
    'use strict';
    
    function init() {
        try {
            console.log('Script.js carregado!');
            
            // Botão de clique
            var btnClick = document.getElementById('btnClick');
            var mensagem = document.getElementById('mensagem');
            
            if (btnClick && mensagem) {
                btnClick.addEventListener('click', function() {
                    try {
                        mensagem.textContent = 'Botão clicado! Você pode começar a editar o código agora.';
                        mensagem.classList.add('show');
                        
                        setTimeout(function() {
                            if (mensagem) {
                                mensagem.classList.remove('show');
                            }
                        }, 5000);
                    } catch (e) {
                        console.error('Erro no botão:', e);
                    }
                });
            }
            
            // Formulário de contato
            var formContato = document.getElementById('formContato');
            
            if (formContato) {
                formContato.addEventListener('submit', function(e) {
                    try {
                        e.preventDefault();
                        
                        var nome = document.getElementById('nome');
                        var email = document.getElementById('email');
                        var mensagemForm = document.getElementById('mensagemForm');
                        
                        if (nome && email && mensagemForm) {
                            console.log('Formulário enviado:', {
                                nome: nome.value,
                                email: email.value,
                                mensagem: mensagemForm.value
                            });
                            alert('Formulário enviado! (Verifique o console para ver os dados)');
                            formContato.reset();
                        }
                    } catch (e) {
                        console.error('Erro no formulário:', e);
                    }
                });
            }
            
            // Navegação suave
            var links = document.querySelectorAll('nav a[href^="#"]');
            
            if (links && links.length > 0) {
                for (var i = 0; i < links.length; i++) {
                    (function(link) {
                        link.addEventListener('click', function(e) {
                            try {
                                e.preventDefault();
                                var targetId = link.getAttribute('href');
                                if (targetId) {
                                    targetId = targetId.substring(1);
                                    var targetElement = document.getElementById(targetId);
                                    
                                    if (targetElement) {
                                        targetElement.scrollIntoView({
                                            behavior: 'smooth',
                                            block: 'start'
                                        });
                                    }
                                }
                            } catch (e) {
                                console.error('Erro na navegação:', e);
                            }
                        });
                    })(links[i]);
                }
            }
        } catch (e) {
            console.error('Erro ao inicializar script:', e);
        }
    }
    
    // Aguarda DOM estar pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // Função utilitária para exibir mensagens
    window.mostrarMensagem = function(texto) {
        try {
            var mensagem = document.getElementById('mensagem');
            if (mensagem) {
                mensagem.textContent = texto;
                mensagem.classList.add('show');
                setTimeout(function() {
                    if (mensagem) {
                        mensagem.classList.remove('show');
                    }
                }, 5000);
            }
        } catch (e) {
            console.error('Erro ao mostrar mensagem:', e);
        }
    };
})();
`;
    
    return code;
}

// Função para gerar CSS inicial baseado nas bibliotecas selecionadas
function generateInitialCSS(libraries) {
    var css = '';
    
    if (libraries.tailwind) {
        css += `/* Tailwind CSS está disponível via CDN */
/* Use classes do Tailwind diretamente no HTML */
body {
  font-family: system-ui, sans-serif;
}

/* Estilos personalizados adicionais */
header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  text-align: center;
}

nav ul {
  list-style: none;
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 1rem;
}

nav a {
  color: white;
  text-decoration: none;
  font-weight: 500;
}

nav a:hover {
  text-decoration: underline;
}

main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

section {
  margin-bottom: 3rem;
  padding: 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

button {
  background: #667eea;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.3s;
}

button:hover {
  background: #5568d3;
}

form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

input, textarea {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
}

footer {
  background: #333;
  color: white;
  text-align: center;
  padding: 2rem;
  margin-top: 3rem;
}

`;
    } else if (libraries.bootstrap) {
        css += `/* Bootstrap está disponível via CDN */
/* Use classes do Bootstrap diretamente no HTML */
body {
  font-family: system-ui, sans-serif;
}

/* Estilos personalizados adicionais */
header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  text-align: center;
}

nav ul {
  list-style: none;
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 1rem;
}

nav a {
  color: white;
  text-decoration: none;
  font-weight: 500;
}

nav a:hover {
  text-decoration: underline;
}

main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

section {
  margin-bottom: 3rem;
  padding: 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

button {
  background: #667eea;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.3s;
}

button:hover {
  background: #5568d3;
}

form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

input, textarea {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
}

footer {
  background: #333;
  color: white;
  text-align: center;
  padding: 2rem;
  margin-top: 3rem;
}

`;
    } else {
        css += `/* Reset e estilos base */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #333;
  line-height: 1.6;
  min-height: 100vh;
}

/* Header */
header {
  background: rgba(255, 255, 255, 0.95);
  padding: 2rem;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

header h1 {
  color: #667eea;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

nav ul {
  list-style: none;
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}

nav a {
  color: #333;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  transition: background 0.3s;
}

nav a:hover {
  background: #667eea;
  color: white;
}

/* Main content */
main {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 2rem;
}

section {
  background: white;
  margin-bottom: 2rem;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

section h2 {
  color: #667eea;
  margin-bottom: 1rem;
  font-size: 2rem;
}

section p {
  margin-bottom: 1rem;
  color: #555;
}

/* Buttons */
button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 4px 10px rgba(102, 126, 234, 0.4);
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(102, 126, 234, 0.6);
}

button:active {
  transform: translateY(0);
}

#mensagem {
  margin-top: 1rem;
  padding: 1rem;
  background: #e8f4f8;
  border-left: 4px solid #667eea;
  border-radius: 5px;
  display: none;
}

#mensagem.show {
  display: block;
}

/* Form */
form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 500px;
}

input, textarea {
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.3s;
}

input:focus, textarea:focus {
  outline: none;
  border-color: #667eea;
}

textarea {
  resize: vertical;
  min-height: 120px;
}

/* Footer */
footer {
  background: rgba(0, 0, 0, 0.8);
  color: white;
  text-align: center;
  padding: 2rem;
  margin-top: 3rem;
}

/* Responsive */
@media (max-width: 768px) {
  header h1 {
    font-size: 2rem;
  }

  nav ul {
    flex-direction: column;
    gap: 0.5rem;
  }

  main {
    padding: 0 1rem;
  }

  section {
    padding: 1.5rem;
  }
}
`;
    }
    
    return css;
}

var files = {
    'index.html': {
        language: 'html',
        content: generateInitialHTML(selectedLibraries)
    },
    'style.css': {
        language: 'css',
        content: generateInitialCSS(selectedLibraries)
    },
    'script.js': {
        language: 'javascript',
        content: generateInitialJS(selectedLibraries)
    }
};

function getFile(name) {
    return files[name] || { language: 'plaintext', content: '' };
}

function saveCurrentFile() {
    if (!editor || !currentFile || !files[currentFile]) return;
    files[currentFile].content = editor.getValue();
}

// Persiste o estado dos arquivos no localStorage para não perder código ao recarregar a página
function persistFiles() {
    try {
        var data = {
            currentFile: currentFile,
            files: files,
            selectedLibraries: selectedLibraries,
            versionHistory: versionHistory,
            installedExtensions: installedExtensions
        };
        localStorage.setItem('vscodeClone_files', JSON.stringify(data));
    } catch (e) {
        console.warn('persistFiles: falha ao salvar no localStorage', e);
    }
}

// Tenta restaurar arquivos salvos anteriormente
function restoreFiles() {
    try {
        var raw = localStorage.getItem('vscodeClone_files');
        if (!raw) {
            // Se não há dados salvos, marca para mostrar o modal depois
            projectInitialized = false;
            return;
        }
        var data = JSON.parse(raw);
        if (data && data.files) {
            files = data.files;
        }
        if (data && data.currentFile && files[data.currentFile]) {
            currentFile = data.currentFile;
        }
        if (data && data.selectedLibraries) {
            selectedLibraries = data.selectedLibraries;
        }
        if (data && data.versionHistory) {
            versionHistory = data.versionHistory;
        }
        if (data && data.installedExtensions) {
            // Garante que installedExtensions seja um array válido
            if (Array.isArray(data.installedExtensions)) {
                installedExtensions = data.installedExtensions;
            } else {
                installedExtensions = [];
            }
        } else {
            // Se não houver extensões salvas, inicializa como array vazio
            installedExtensions = [];
        }
        projectInitialized = true;
    } catch (e) {
        console.warn('restoreFiles: falha ao ler do localStorage', e);
        projectInitialized = false;
    }
}

// Mostra o modal de seleção de bibliotecas
function showLibraryModal() {
    var modal = document.getElementById('library-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

// Esconde o modal de seleção de bibliotecas
function hideLibraryModal() {
    var modal = document.getElementById('library-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Confirma a seleção de bibliotecas e inicializa o projeto
function confirmLibrarySelection() {
    // Lê as seleções do modal
    selectedLibraries.react = document.getElementById('lib-react').checked;
    selectedLibraries.vue = document.getElementById('lib-vue').checked;
    selectedLibraries.svelte = document.getElementById('lib-svelte').checked;
    selectedLibraries.tailwind = document.getElementById('lib-tailwind').checked;
    selectedLibraries.bootstrap = document.getElementById('lib-bootstrap').checked;
    selectedLibraries.threejs = document.getElementById('lib-threejs').checked;
    
    // Instala extensões automaticamente baseado nos frameworks selecionados
    installExtensionsForFrameworks();
    
    // Gera os arquivos iniciais com base nas bibliotecas selecionadas
    files['index.html'].content = generateInitialHTML(selectedLibraries);
    files['style.css'].content = generateInitialCSS(selectedLibraries);
    files['script.js'].content = generateInitialJS(selectedLibraries);
    
    // Marca o projeto como inicializado
    projectInitialized = true;
    
    // Salva as bibliotecas selecionadas
    persistFiles();
    
    // Esconde o modal
    hideLibraryModal();
    
    // Reinicializa o editor com os novos arquivos
    if (editor) {
        var file = getFile(currentFile);
        editor.setValue(file.content);
        monaco.editor.setModelLanguage(editor.getModel(), file.language);
    } else {
        // Se o editor ainda não foi criado, aguarda a criação
        setTimeout(function () {
            if (editor) {
                var file = getFile(currentFile);
                editor.setValue(file.content);
                monaco.editor.setModelLanguage(editor.getModel(), file.language);
            }
        }, 500);
    }
    
    // Atualiza a UI
    renderExplorer();
    renderTabs();
    renderExtensions();
    initializeExtensions();
}

// Instala extensões automaticamente baseado nos frameworks selecionados
function installExtensionsForFrameworks() {
    // Sempre instala extensões essenciais
    // Removido 'live-preview' da lista de extensões essenciais
    // Usuário pode instalar manualmente se quiser
    var essentialExtensions = ['prettier', 'emmet', 'code-snippets'];
    
    essentialExtensions.forEach(function(extId) {
        if (installedExtensions.indexOf(extId) === -1) {
            installedExtensions.push(extId);
        }
    });
    
    // Instala extensões específicas para frameworks
    if (selectedLibraries.react || selectedLibraries.vue) {
        if (installedExtensions.indexOf('code-snippets') === -1) {
            installedExtensions.push('code-snippets');
        }
    }
    
    if (selectedLibraries.tailwind || selectedLibraries.bootstrap) {
        if (installedExtensions.indexOf('color-picker') === -1) {
            installedExtensions.push('color-picker');
        }
    }
    
    if (selectedLibraries.threejs) {
        if (installedExtensions.indexOf('beautify') === -1) {
            installedExtensions.push('beautify');
        }
    }
}

// Garante que a biblioteca JSZip esteja carregada antes de usar (carrega dinamicamente se precisar)
function ensureJSZip(onReady) {
    if (window.JSZip) {
        onReady();
        return;
    }
    var existing = document.querySelector('script[data-jszip-loader="1"]');
    if (existing) {
        existing.addEventListener('load', function () {
            if (window.JSZip) onReady();
        });
        return;
    }
    // jszip.min.js detecta AMD (define.amd) e então NÃO coloca JSZip em window.
    // Desligamos temporariamente define.amd pra forçar global JSZip no navegador.
    var originalDefine = window.define;
    var hadAmd = originalDefine && originalDefine.amd;
    if (hadAmd) {
        delete originalDefine.amd;
    }

    var s = document.createElement('script');
    s.src = 'jszip.min.js';
    s.async = true;
    s.setAttribute('data-jszip-loader', '1');
    s.onload = function () {
        // restaura define.amd depois de carregar o JSZip
        if (hadAmd && originalDefine) {
            originalDefine.amd = hadAmd;
        }
        if (window.JSZip) {
            onReady();
        } else {
            console.error('ensureJSZip: jszip.min.js carregado, mas window.JSZip não encontrado');
            alert('Erro: JSZip não foi inicializado corretamente.');
        }
    };
    s.onerror = function () {
        console.error('ensureJSZip: falha ao carregar jszip.min.js');
        alert('Erro ao carregar jszip.min.js. Verifique se o arquivo existe na pasta do projeto.');
    };
    document.head.appendChild(s);
}

// Variável global para controlar se o projeto já foi inicializado
var projectInitialized = false;

// tenta restaurar arquivos salvos antes de inicializar o Monaco
restoreFiles();

if (!window.__vscodemod_monaco_init) {
    window.__vscodemod_monaco_init = true;

    require.config({ paths: { vs: 'https://unpkg.com/monaco-editor@0.45.0/min/vs' } });

    require(['vs/editor/editor.main'], function () {
        if (!window.monaco) return; // fail-safe

        if (!window.__vscodemod_editor_created) {
            var file = getFile(currentFile);
            // Carrega configurações salvas
            var savedSettings = localStorage.getItem('vscode-clone-settings');
            var settings = savedSettings ? JSON.parse(savedSettings) : {
                fontSize: 14,
                tabSize: 2,
                wordWrap: false,
                minimap: true,
                lineNumbers: true,
                theme: 'vs-dark'
            };
            
            var file = getFile(currentFile);
            editor = monaco.editor.create(document.getElementById('editor'), {
                value: file.content,
                language: file.language,
                theme: settings.theme || 'vs-dark',
                fontSize: settings.fontSize || 14,
                tabSize: settings.tabSize || 2,
                wordWrap: settings.wordWrap ? 'on' : 'off',
                minimap: { enabled: settings.minimap !== false },
                lineNumbers: settings.lineNumbers !== false ? 'on' : 'off',
                automaticLayout: true,
                scrollBeyondLastLine: false,
                renderWhitespace: 'selection',
                formatOnPaste: true,
                formatOnType: true,
                suggestOnTriggerCharacters: true,
                acceptSuggestionOnEnter: 'on',
                quickSuggestions: true,
                quickSuggestionsDelay: 100,
                parameterHints: { enabled: true },
                hover: { enabled: true },
                contextmenu: true,
                mouseWheelZoom: true,
                cursorBlinking: 'smooth',
                cursorSmoothCaretAnimation: 'on',
                smoothScrolling: true,
                bracketPairColorization: { enabled: true },
                guides: {
                    bracketPairs: true,
                    indentation: true
                }
            });
            window.__vscodemod_editor_created = true;
            window.__vscodemod_editor = editor;

            // auto-save: sempre que o usuário digitar, salva o arquivo atual e persiste no localStorage
            editor.onDidChangeModelContent(function () {
                saveCurrentFile();
                persistFiles();
                // Atualiza Source Control se estiver visível
                if (currentView === 'source-control') {
                    renderSourceControl();
                }
                // Atualiza status bar
                updateStatusBar();
            });
            
            // Atualiza status bar quando o cursor se move
            editor.onDidChangeCursorPosition(function() {
                updateStatusBar();
            });
            
            // Inicializa extensões após o editor estar pronto
            setTimeout(function() {
                initializeExtensions();
            }, 500);
        } else {
            // já criado em outra execução (evita duplicata)
            editor = window.__vscodemod_editor;
        }
    });
} else {
    // já inicializado, apenas conecta a referência caso exista
    editor = window.__vscodemod_editor || null;
}

// Garante que o editor exista antes de usar
function ensureEditor() {
    if (!editor) {
        // Tenta aguardar o editor estar pronto
        if (window.__vscodemod_editor) {
            editor = window.__vscodemod_editor;
            return true;
        }
        // Se ainda não estiver pronto, retorna false silenciosamente
        return false;
    }
    return true;
}

function trocarLingua() {
    if (!ensureEditor()) return;
    const l = document.getElementById('lingua').value;
    monaco.editor.setModelLanguage(editor.getModel(), l);
}

// troca de "arquivo" (tabs + explorer)
function setActiveFile(name) {
    if (!ensureEditor()) return;
    // salva o arquivo atual antes de trocar
    saveCurrentFile();
    currentFile = name;

    // tabs
    document.querySelectorAll('.tab').forEach(t => {
        t.classList.toggle('active', t.getAttribute('data-file') === name);
    });

    // explorer
    document.querySelectorAll('.explorer-file').forEach(f => {
        f.classList.toggle('active', f.getAttribute('data-file') === name);
    });

    // idioma automático
    var file = getFile(name);
    // atualiza select só se a linguagem existir na lista
    if (['javascript', 'html', 'css'].includes(file.language)) {
        document.getElementById('lingua').value = file.language;
    }
    monaco.editor.setModelLanguage(editor.getModel(), file.language);

    editor.setValue(file.content);
}

function getFileIcon(name) {
    if (name.endsWith('.html')) return 'codicon-file-code';
    if (name.endsWith('.css')) return 'codicon-symbol-color';
    if (name.endsWith('.js')) return 'codicon-symbol-constant';
    return 'codicon-file';
}

function renderExplorer() {
    const container = document.getElementById('explorer-files');
    if (!container) return;
    container.innerHTML = '';
    Object.keys(files).forEach(name => {
        const file = files[name];
        const el = document.createElement('div');
        el.className = 'explorer-file' + (name === currentFile ? ' active' : '');
        el.setAttribute('data-file', name);

        const icon = document.createElement('span');
        const iconClass = getFileIcon(name);
        icon.className = 'explorer-file-icon codicon ' + iconClass + ' icon-blue';

        const label = document.createElement('span');
        label.textContent = name;

        el.appendChild(icon);
        el.appendChild(label);

        el.addEventListener('click', function () {
            setActiveFile(name);
        });

        container.appendChild(el);
    });
}

function renderTabs() {
    const tabs = document.getElementById('tabs');
    if (!tabs) return;
    tabs.innerHTML = '';
    Object.keys(files).forEach(name => {
        const tab = document.createElement('div');
        tab.className = 'tab' + (name === currentFile ? ' active' : '');
        tab.setAttribute('data-file', name);
        tab.textContent = name;
        tab.addEventListener('click', function () {
            setActiveFile(name);
        });
        tabs.appendChild(tab);
    });
}

function novoArquivo() {
    if (!ensureEditor()) return;
    let nome = prompt('Nome do novo arquivo (ex: pagina.html, estilo.css, app.js):');
    if (!nome) return;
    nome = nome.trim();
    if (!nome) return;
    if (files[nome]) {
        alert('Já existe um arquivo com esse nome.');
        return;
    }
    let language = 'plaintext';
    if (nome.endsWith('.js')) language = 'javascript';
    else if (nome.endsWith('.html')) language = 'html';
    else if (nome.endsWith('.css')) language = 'css';

    files[nome] = { language: language, content: '' };
    renderExplorer();
    renderTabs();
    setActiveFile(nome);
    persistFiles();
}

function excluirArquivoAtual() {
    if (!currentFile || !files[currentFile]) return;
    if (currentFile === 'index.html') {
        alert('Não é possível excluir o arquivo principal index.html.');
        return;
    }
    if (!confirm('Excluir arquivo "' + currentFile + '"?')) return;
    delete files[currentFile];
    const restantes = Object.keys(files);
    currentFile = restantes[0] || null;
    if (currentFile && editor) {
        const file = getFile(currentFile);
        monaco.editor.setModelLanguage(editor.getModel(), file.language);
        editor.setValue(file.content);
    }
    renderExplorer();
    renderTabs();
    renderSourceControl();
    persistFiles();
}

// =============================
// SOURCE CONTROL (Versionamento)
// =============================

// Troca entre Explorer, Source Control, Extensions, Search e Settings
function switchView(view) {
    currentView = view;
    var explorer = document.getElementById('explorer');
    var sourceControl = document.getElementById('source-control');
    var extensions = document.getElementById('extensions');
    var search = document.getElementById('search');
    var settings = document.getElementById('settings');
    var sidebarHeader = document.getElementById('sidebar-header');
    
    // Remove active de todos
    if (explorer) explorer.classList.remove('active');
    if (sourceControl) sourceControl.classList.remove('active');
    if (extensions) extensions.classList.remove('active');
    if (search) search.classList.remove('active');
    if (settings) settings.classList.remove('active');
    
    if (view === 'explorer') {
        if (explorer) explorer.classList.add('active');
        if (sidebarHeader) {
            sidebarHeader.innerHTML = '<span>Explorador</span><div id="sidebar-header-actions"><button id="btnNewFile" title="Novo arquivo">+</button><button id="btnDeleteFile" title="Excluir arquivo atual">🗑</button></div>';
            // Re-adiciona listeners
            document.getElementById('btnNewFile').addEventListener('click', novoArquivo);
            document.getElementById('btnDeleteFile').addEventListener('click', excluirArquivoAtual);
        }
    } else if (view === 'search') {
        if (search) search.classList.add('active');
        if (sidebarHeader) {
            sidebarHeader.innerHTML = '<span>Buscar</span>';
        }
    } else if (view === 'settings') {
        if (settings) settings.classList.add('active');
        if (sidebarHeader) {
            sidebarHeader.innerHTML = '<span>Configurações</span>';
        }
    } else if (view === 'source-control') {
        if (sourceControl) sourceControl.classList.add('active');
        if (sidebarHeader) {
            sidebarHeader.innerHTML = '<span>Controle de Código-Fonte</span>';
        }
        renderSourceControl();
    } else if (view === 'extensions') {
        if (extensions) extensions.classList.add('active');
        if (sidebarHeader) {
            sidebarHeader.innerHTML = '<span>Extensões</span>';
        }
        renderExtensions();
    }
}

// Detecta mudanças nos arquivos
function detectChanges() {
    var changes = [];
    Object.keys(files).forEach(function(filename) {
        var file = files[filename];
        // Verifica se há conteúdo (arquivo modificado)
        if (file.content && file.content.trim().length > 0) {
            changes.push({
                filename: filename,
                status: 'modified',
                content: file.content
            });
        }
    });
    return changes;
}

// Renderiza o painel de Source Control
function renderSourceControl() {
    var changesContainer = document.getElementById('source-control-changes');
    var statsContainer = document.getElementById('source-control-stats');
    var historyContainer = document.getElementById('source-control-history');
    
    if (!changesContainer || !statsContainer || !historyContainer) return;

    // Detecta mudanças
    var changes = detectChanges();
    
    // Renderiza mudanças
    changesContainer.innerHTML = '';
    if (changes.length === 0) {
        changesContainer.innerHTML = '<div class="source-control-item" style="color: #888; padding: 8px;">Nenhuma mudança detectada</div>';
    } else {
        changes.forEach(function(change) {
            var item = document.createElement('div');
            item.className = 'source-control-item';
            item.innerHTML = '<i class="codicon codicon-file-modified icon-blue"></i><span>' + change.filename + '</span>';
            changesContainer.appendChild(item);
        });
    }
    
    // Estatísticas
    statsContainer.textContent = changes.length + ' arquivo(s) modificado(s)';
    
    // Renderiza histórico
    renderSourceControlHistory();
}

// Renderiza o histórico de commits
function renderSourceControlHistory() {
    var historyContainer = document.getElementById('source-control-history');
    if (!historyContainer) return;
    
    historyContainer.innerHTML = '';
    
    if (versionHistory.length === 0) {
        historyContainer.innerHTML = '<div style="color: #888; padding: 8px; font-size: 12px;">Nenhum commit ainda</div>';
        return;
    }
    
    // Mostra os últimos 10 commits
    var recentCommits = versionHistory.slice(-10).reverse();
    
    recentCommits.forEach(function(commit) {
        var commitDiv = document.createElement('div');
        commitDiv.className = 'source-control-commit';
        
        var header = document.createElement('div');
        header.className = 'source-control-commit-header';
        header.innerHTML = '<i class="codicon codicon-git-commit icon-blue"></i><strong>' + commit.message + '</strong>';
        
        var date = document.createElement('div');
        date.className = 'source-control-commit-date';
        date.textContent = formatDate(commit.timestamp);
        
        var actions = document.createElement('div');
        actions.className = 'source-control-actions';
        
        var btnRestore = document.createElement('button');
        btnRestore.innerHTML = '<i class="codicon codicon-arrow-left"></i> Restaurar';
        btnRestore.onclick = function() {
            restaurarVersao(commit.id);
        };
        
        actions.appendChild(btnRestore);
        
        commitDiv.appendChild(header);
        commitDiv.appendChild(date);
        commitDiv.appendChild(actions);
        
        historyContainer.appendChild(commitDiv);
    });
}

// Faz commit das mudanças atuais
function fazerCommit() {
    if (!ensureEditor()) return;
    
    saveCurrentFile();
    
    var messageInput = document.getElementById('commit-message');
    var message = messageInput ? messageInput.value.trim() : '';
    
    if (!message) {
        message = 'Commit sem mensagem';
    }
    
    // Cria snapshot dos arquivos atuais
    var snapshot = {};
    Object.keys(files).forEach(function(filename) {
        snapshot[filename] = {
            content: files[filename].content,
            language: files[filename].language
        };
    });
    
    // Cria commit
    var commit = {
        id: Date.now(),
        message: message,
        timestamp: new Date().toISOString(),
        snapshot: snapshot
    };
    
    versionHistory.push(commit);
    
    // Limpa mensagem
    if (messageInput) {
        messageInput.value = '';
    }
    
    // Atualiza UI
    renderSourceControl();
    persistFiles();
    
    console.log('Commit criado:', commit);
}

// Restaura uma versão anterior
function restaurarVersao(commitId) {
    if (!confirm('Deseja restaurar esta versão? As mudanças atuais serão perdidas.')) {
        return;
    }
    
    var commit = versionHistory.find(function(c) {
        return c.id === commitId;
    });
    
    if (!commit || !commit.snapshot) {
        alert('Commit não encontrado.');
        return;
    }
    
    // Restaura arquivos
    Object.keys(commit.snapshot).forEach(function(filename) {
        if (files[filename]) {
            files[filename].content = commit.snapshot[filename].content;
            files[filename].language = commit.snapshot[filename].language;
        }
    });
    
    // Atualiza editor se estiver no arquivo correto
    if (editor && currentFile && files[currentFile]) {
        var file = getFile(currentFile);
        editor.setValue(file.content);
        monaco.editor.setModelLanguage(editor.getModel(), file.language);
    }
    
    renderExplorer();
    renderTabs();
    renderSourceControl();
    persistFiles();
    
    alert('Versão restaurada com sucesso!');
}

// Formata data para exibição
function formatDate(isoString) {
    var date = new Date(isoString);
    var now = new Date();
    var diff = now - date;
    
    var seconds = Math.floor(diff / 1000);
    var minutes = Math.floor(seconds / 60);
    var hours = Math.floor(minutes / 60);
    var days = Math.floor(hours / 24);
    
    if (seconds < 60) {
        return 'há ' + seconds + ' segundo(s)';
    } else if (minutes < 60) {
        return 'há ' + minutes + ' minuto(s)';
    } else if (hours < 24) {
        return 'há ' + hours + ' hora(s)';
    } else if (days < 7) {
        return 'há ' + days + ' dia(s)';
    } else {
        return date.toLocaleDateString('pt-BR') + ' ' + date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }
}

// =============================
// EXTENSIONS (Sistema de Extensões)
// =============================

// Renderiza a lista de extensões
function renderExtensions(searchTerm) {
    var container = document.getElementById('extensions-list');
    if (!container) return;
    
    container.innerHTML = '';
    
    var filtered = availableExtensions;
    if (searchTerm && searchTerm.trim()) {
        var term = searchTerm.toLowerCase();
        filtered = availableExtensions.filter(function(ext) {
            return ext.name.toLowerCase().includes(term) ||
                   ext.description.toLowerCase().includes(term) ||
                   ext.author.toLowerCase().includes(term);
        });
    }
    
    if (filtered.length === 0) {
        container.innerHTML = '<div style="padding: 20px; text-align: center; color: #888;">Nenhuma extensão encontrada</div>';
        return;
    }
    
    filtered.forEach(function(ext) {
        var isInstalled = installedExtensions.indexOf(ext.id) !== -1;
        
        var item = document.createElement('div');
        item.className = 'extension-item';
        
        var header = document.createElement('div');
        header.className = 'extension-header';
        header.innerHTML = '<div><span class="extension-name"><i class="codicon ' + ext.icon + ' icon-blue"></i> ' + ext.name + '</span><span class="extension-version">v' + ext.version + '</span></div>';
        
        var description = document.createElement('div');
        description.className = 'extension-description';
        description.textContent = ext.description;
        
        var author = document.createElement('div');
        author.className = 'extension-author';
        author.textContent = 'por ' + ext.author;
        
        var actions = document.createElement('div');
        actions.className = 'extension-actions';
        
        var btn = document.createElement('button');
        if (isInstalled) {
            btn.className = 'installed';
            btn.innerHTML = '<i class="codicon codicon-check"></i> Instalado';
            btn.onclick = function() {
                desinstalarExtensao(ext.id);
            };
        } else {
            btn.innerHTML = '<i class="codicon codicon-cloud-download"></i> Instalar';
            btn.onclick = function() {
                instalarExtensao(ext.id);
            };
        }
        
        actions.appendChild(btn);
        
        item.appendChild(header);
        item.appendChild(description);
        item.appendChild(author);
        item.appendChild(actions);
        
        // Adiciona botão especial para Live Preview (Auto-Save)
        if (ext.id === 'live-preview') {
            var extraButtonContainer = document.createElement('div');
            extraButtonContainer.style.marginTop = '8px';
            extraButtonContainer.style.paddingTop = '8px';
            extraButtonContainer.style.borderTop = '1px solid #3e3e42';
            
            var extraButton = document.createElement('button');
            extraButton.className = 'extension-actions';
            extraButton.style.width = '100%';
            extraButton.style.justifyContent = 'center';
            extraButton.innerHTML = '<i class="codicon codicon-play icon-blue"></i> Executar Preview';
            extraButton.onclick = function() {
                executar();
            };
            
            extraButtonContainer.appendChild(extraButton);
            item.appendChild(extraButtonContainer);
        }
        
        container.appendChild(item);
    });
}

// Renderiza botões das extensões instaladas na Activity Bar
function renderInstalledExtensionsActivity() {
    var container = document.getElementById('installed-extensions-activity');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Verifica se installedExtensions é um array válido e não está vazio
    if (!installedExtensions || !Array.isArray(installedExtensions) || installedExtensions.length === 0) {
        return;
    }
    
    // Itera apenas sobre extensões realmente instaladas
    installedExtensions.forEach(function(extId) {
        // Verifica se o ID existe no array de extensões instaladas
        if (!extId || typeof extId !== 'string') {
            return;
        }
        
        var ext = availableExtensions.find(function(e) { return e.id === extId; });
        if (!ext) {
            // Se a extensão não existe mais na lista disponível, pula
            return;
        }
        
        var item = document.createElement('div');
        item.className = 'extension-activity-item';
        item.title = ext.name;
        item.innerHTML = '<i class="codicon ' + ext.icon + ' icon-blue"></i>';
        
        // Adiciona ação específica para cada extensão
        item.onclick = function() {
            handleExtensionActivityClick(extId);
        };
        
        container.appendChild(item);
    });
}

// Manipula o clique nos botões de extensão na Activity Bar
function handleExtensionActivityClick(extensionId) {
    switch(extensionId) {
        case 'live-preview':
            // Para Live Preview, executa o preview
            executar();
            break;
        case 'prettier':
        case 'beautify':
            // Para formatadores, formata o código
            formatCode();
            break;
        case 'emmet':
            // Para Emmet, apenas mostra notificação (já está ativo)
            showNotification('Emmet está ativo! Use Tab para expandir atalhos.', 'info');
            break;
        case 'code-snippets':
            // Para snippets, mostra notificação
            showNotification('Code Snippets está ativo! Digite "html5" ou "css-reset" e pressione Tab.', 'info');
            break;
        case 'minify':
            // Para minify, mostra notificação
            showNotification('Use Ctrl+Shift+P e busque "Minify" para minificar o código.', 'info');
            break;
        case 'code-comments':
            // Para comentários, mostra notificação
            showNotification('Smart Comments está ativo! Use Ctrl+/ para comentar/descomentar.', 'info');
            break;
        default:
            // Para outras extensões, abre o painel de extensões
            switchView('extensions');
            // Ativa o item de Extensions na Activity Bar
            var activityItems = document.querySelectorAll('.activity-item');
            if (activityItems.length >= 5) {
                activityItems.forEach(function(item) {
                    item.classList.remove('active');
                });
                activityItems[4].classList.add('active'); // Extensions é o 5º item (índice 4)
            }
            break;
    }
}

// Instala uma extensão
function instalarExtensao(extensionId) {
    if (installedExtensions.indexOf(extensionId) !== -1) {
        alert('Extensão já está instalada!');
        return;
    }
    
    installedExtensions.push(extensionId);
    persistFiles();
    renderExtensions();
    renderInstalledExtensionsActivity();
    initializeExtensions();
    
    var ext = availableExtensions.find(function(e) { return e.id === extensionId; });
    if (ext) {
        alert('Extensão "' + ext.name + '" instalada com sucesso!');
    }
}

// Desinstala uma extensão
function desinstalarExtensao(extensionId) {
    if (!confirm('Deseja desinstalar esta extensão?')) {
        return;
    }
    
    var index = installedExtensions.indexOf(extensionId);
    if (index !== -1) {
        installedExtensions.splice(index, 1);
        persistFiles();
        renderExtensions();
        renderInstalledExtensionsActivity();
        initializeExtensions();
        
        var ext = availableExtensions.find(function(e) { return e.id === extensionId; });
        if (ext) {
            alert('Extensão "' + ext.name + '" desinstalada!');
        }
    }
}

// Inicializa as extensões instaladas
function initializeExtensions() {
    // Remove listeners anteriores
    if (window.__extensionListeners) {
        window.__extensionListeners.forEach(function(listener) {
            if (listener.remove) listener.remove();
        });
    }
    window.__extensionListeners = [];
    
    installedExtensions.forEach(function(extId) {
        var ext = availableExtensions.find(function(e) { return e.id === extId; });
        if (!ext) return;
        
        switch(extId) {
            case 'prettier':
                initPrettier();
                break;
            case 'emmet':
                initEmmet();
                break;
            case 'color-picker':
                initColorPicker();
                break;
            case 'code-snippets':
                initCodeSnippets();
                break;
            case 'minify':
                initMinify();
                break;
            case 'beautify':
                initBeautify();
                break;
            case 'live-preview':
                initLivePreview();
                break;
            case 'code-comments':
                initCodeComments();
                break;
        }
    });
}

// Prettier - Formatação de código
function initPrettier() {
    if (!editor || !window.monaco) return;
    
    // Adiciona comando de formatação (Shift+Alt+F é o padrão do VS Code)
    try {
        editor.addCommand(monaco.KeyMod.Shift | monaco.KeyMod.Alt | monaco.KeyCode.KeyF, function() {
            formatCode();
        });
        
        // Também formata ao salvar se configurado
        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, function() {
            saveCurrentFile();
            persistFiles();
            // Formata automaticamente
            setTimeout(function() {
                formatCode();
            }, 100);
        });
    } catch(e) {
        console.warn('Erro ao adicionar comandos do Prettier:', e);
    }
}

function formatCode() {
    if (!editor) return;
    var model = editor.getModel();
    if (!model) return;
    
    var content = model.getValue();
    var language = model.getLanguageId();
    var formatted = content;
    
    // Formatação melhorada
    if (language === 'html') {
        formatted = formatHTML(content);
    } else if (language === 'css') {
        formatted = formatCSS(content);
    } else if (language === 'javascript') {
        formatted = formatJS(content);
    }
    
    if (formatted !== content) {
        var position = editor.getPosition();
        editor.setValue(formatted);
        // Restaura posição do cursor
        if (position) {
            editor.setPosition(position);
        }
        // Mostra notificação visual
        showNotification('Código formatado!', 'success');
    }
}

function formatHTML(html) {
    // Formatação melhorada de HTML
    var indent = 0;
    var formatted = '';
    var lines = html.split(/\r?\n/);
    var indentSize = 2;
    
    lines.forEach(function(line, index) {
        var trimmed = line.trim();
        if (!trimmed) {
            formatted += '\n';
            return;
        }
        
        // Fecha tag - diminui indentação antes
        if (trimmed.startsWith('</')) {
            indent = Math.max(0, indent - 1);
        }
        
        formatted += ' '.repeat(indent * indentSize) + trimmed + '\n';
        
        // Abre tag - aumenta indentação depois
        if (trimmed.startsWith('<') && !trimmed.startsWith('</') && !trimmed.endsWith('/>') && !trimmed.includes('<!')) {
            indent++;
        }
    });
    
    return formatted.trim() + '\n';
}

function formatCSS(css) {
    // Formatação melhorada de CSS
    var formatted = css
        .replace(/\s*\{\s*/g, ' {\n  ')
        .replace(/\s*\}\s*/g, '\n}\n')
        .replace(/\s*;\s*/g, ';\n  ')
        .replace(/\s*:\s*/g, ': ')
        .replace(/\n\s*\n\s*\n/g, '\n\n')
        .replace(/^\s+|\s+$/g, '');
    
    // Adiciona linha em branco entre regras
    formatted = formatted.replace(/\}\n([^\s}])/g, '}\n\n$1');
    
    return formatted + '\n';
}

function formatJS(js) {
    // Formatação melhorada de JS
    var formatted = js
        .replace(/\s*\{\s*/g, ' {\n  ')
        .replace(/\s*\}\s*/g, '\n}\n')
        .replace(/\s*;\s*/g, ';\n')
        .replace(/\s*,\s*/g, ', ')
        .replace(/\s*=\s*/g, ' = ')
        .replace(/\s*\(\s*/g, '(')
        .replace(/\s*\)\s*/g, ')')
        .replace(/\n\s*\n\s*\n/g, '\n\n')
        .replace(/^\s+|\s+$/g, '');
    
    // Melhora indentação de blocos
    var lines = formatted.split('\n');
    var indent = 0;
    var result = [];
    
    lines.forEach(function(line) {
        var trimmed = line.trim();
        if (!trimmed) {
            result.push('');
            return;
        }
        
        if (trimmed.endsWith('}')) indent = Math.max(0, indent - 1);
        result.push('  '.repeat(indent) + trimmed);
        if (trimmed.endsWith('{')) indent++;
    });
    
    return result.join('\n') + '\n';
}

// Emmet - Atalhos HTML
function initEmmet() {
    if (!editor || !window.monaco) return;
    
    editor.onKeyDown(function(e) {
        if (e.keyCode === monaco.KeyCode.Tab) {
            var model = editor.getModel();
            if (!model) return;
            
            var position = editor.getPosition();
            if (!position) return;
            
            var line = model.getLineContent(position.lineNumber);
            var beforeCursor = line.substring(0, position.column - 1);
            
            // Emmet melhorado
            if (model.getLanguageId() === 'html') {
                // div.container -> <div class="container"></div>
                // div#main -> <div id="main"></div>
                // ul>li*3 -> <ul><li></li><li></li><li></li></ul>
                var emmetMatch = beforeCursor.match(/(\w+)([\.#]\w+|[>+]\w+|>\w+\*\d+)?$/);
                if (emmetMatch) {
                    e.preventDefault();
                    var tag = emmetMatch[1];
                    var selector = emmetMatch[2] || '';
                    var className = '';
                    var id = '';
                    var html = '';
                    
                    // Processa seletores
                    if (selector.startsWith('.')) {
                        className = selector.substring(1);
                    } else if (selector.startsWith('#')) {
                        id = selector.substring(1);
                    } else if (selector.includes('>')) {
                        // ul>li
                        var parts = selector.split('>');
                        var parentTag = parts[0] || tag;
                        var childTag = parts[1];
                        if (childTag && childTag.includes('*')) {
                            // li*3
                            var childParts = childTag.split('*');
                            var child = childParts[0];
                            var count = parseInt(childParts[1]) || 1;
                            html = '<' + parentTag + '>';
                            for (var i = 0; i < count; i++) {
                                html += '<' + child + '></' + child + '>';
                            }
                            html += '</' + parentTag + '>';
                        } else {
                            html = '<' + parentTag + '><' + childTag + '></' + childTag + '></' + parentTag + '>';
                        }
                    } else {
                        html = '<' + tag;
                        if (id) html += ' id="' + id + '"';
                        if (className) html += ' class="' + className + '"';
                        html += '></' + tag + '>';
                    }
                    
                    if (html) {
                        var range = new monaco.Range(position.lineNumber, position.column - emmetMatch[0].length, position.lineNumber, position.column);
                        editor.executeEdits('emmet', [{
                            range: range,
                            text: html
                        }]);
                    }
                }
            }
        }
    });
}

// Color Picker - Seletor de cores
function initColorPicker() {
    // Implementação básica - pode ser expandida
    console.log('Color Picker instalado');
}

// Code Snippets
function initCodeSnippets() {
    if (!editor || !window.monaco) return;
    
    // Snippets baseados nos frameworks instalados
    var snippets = {
        'html5': '<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title></title>\n</head>\n<body>\n  \n</body>\n</html>',
        'css-reset': '* {\n  margin: 0;\n  padding: 0;\n  box-sizing: border-box;\n}',
        'js-function': 'function functionName() {\n  \n}',
        'js-arrow': 'const functionName = () => {\n  \n};'
    };
    
    // Adiciona snippets específicos para frameworks
    if (selectedLibraries.react) {
        snippets['react-component'] = 'function ComponentName() {\n  return (\n    <div>\n      \n    </div>\n  );\n}';
        snippets['react-usestate'] = 'const [state, setState] = useState(initialValue);';
        snippets['react-useeffect'] = 'useEffect(() => {\n  \n}, []);';
    }
    
    if (selectedLibraries.vue) {
        snippets['vue-component'] = 'const { createApp } = Vue;\n\ncreateApp({\n  data() {\n    return {\n      \n    };\n  }\n}).mount(\'#app\');';
    }
    
    if (selectedLibraries.tailwind) {
        snippets['tailwind-container'] = '<div class="container mx-auto px-4">\n  \n</div>';
    }
    
    if (selectedLibraries.bootstrap) {
        snippets['bootstrap-container'] = '<div class="container">\n  \n</div>';
    }
    
    editor.onKeyDown(function(e) {
        if (e.keyCode === monaco.KeyCode.Tab) {
            var model = editor.getModel();
            if (!model) return;
            
            var position = editor.getPosition();
            if (!position) return;
            
            var line = model.getLineContent(position.lineNumber);
            var beforeCursor = line.substring(0, position.column - 1);
            
            for (var key in snippets) {
                if (beforeCursor.endsWith(key)) {
                    e.preventDefault();
                    var snippet = snippets[key];
                    var range = new monaco.Range(position.lineNumber, position.column - key.length, position.lineNumber, position.column);
                    editor.executeEdits('snippet', [{
                        range: range,
                        text: snippet
                    }]);
                    showNotification('Snippet "' + key + '" inserido!', 'info');
                    break;
                }
            }
        }
    });
}

// Minify Code
function initMinify() {
    if (!editor || !window.monaco) return;
    
    // Adiciona comando para minificar (Ctrl+Shift+M)
    try {
        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.KeyM, function() {
            minifyCode();
        });
    } catch(e) {
        console.warn('Erro ao adicionar comando Minify:', e);
    }
}

function minifyCode() {
    if (!editor) return;
    var model = editor.getModel();
    if (!model) return;
    
    var content = model.getValue();
    var language = model.getLanguageId();
    var minified = content;
    
    if (language === 'html') {
        minified = content.replace(/>\s+</g, '><').replace(/\s+/g, ' ').trim();
    } else if (language === 'css') {
        minified = content.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*\{\s*/g, '{').replace(/\s*\}\s*/g, '}').replace(/\s*;\s*/g, ';').trim();
    } else if (language === 'javascript') {
        minified = content.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*/g, '').replace(/\s+/g, ' ').replace(/\s*\{\s*/g, '{').replace(/\s*\}\s*/g, '}').replace(/\s*;\s*/g, ';').trim();
    }
    
    editor.setValue(minified);
    showNotification('Código minificado!', 'success');
}

// Beautify Code
function initBeautify() {
    if (!editor || !window.monaco) return;
    
    // Beautify é basicamente o mesmo que formatCode, mas com nome diferente
    try {
        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.KeyB, function() {
            formatCode();
        });
    } catch(e) {
        console.warn('Erro ao adicionar comando Beautify:', e);
    }
}

// Live Preview - Apenas salva automaticamente, não executa preview
var livePreviewTimeout = null;
function initLivePreview() {
    if (!editor) return;
    
    // Remove listener anterior se existir
    if (window.__livePreviewDisposable) {
        window.__livePreviewDisposable.dispose();
    }
    
    // Live Preview agora apenas salva automaticamente, sem executar o preview
    // Isso evita que o preview abra automaticamente e atrapalhe o trabalho
    window.__livePreviewDisposable = editor.onDidChangeModelContent(function() {
        if (livePreviewTimeout) {
            clearTimeout(livePreviewTimeout);
        }
        livePreviewTimeout = setTimeout(function() {
            // Apenas salva automaticamente após 1 segundo de inatividade
            // Não executa o preview para não atrapalhar
            saveCurrentFile();
            persistFiles();
        }, 1000);
    });
    
    // Não mostra notificação para não incomodar
    // showNotification('Live Preview ativado! Os arquivos serão salvos automaticamente.', 'info');
}

// Code Comments
function initCodeComments() {
    if (!editor || !window.monaco) return;
    
    // Ctrl+/ já funciona nativamente no Monaco, mas vamos melhorar
    try {
        // Adiciona atalho alternativo
        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Slash, function() {
            toggleComment();
        });
    } catch(e) {
        // Comando já existe, tudo bem
    }
}

function toggleComment() {
    if (!editor) return;
    var model = editor.getModel();
    if (!model) return;
    
    var selection = editor.getSelection();
    var language = model.getLanguageId();
    var commentStart = '//';
    var commentEnd = '';
    
    if (language === 'html') {
        commentStart = '<!--';
        commentEnd = '-->';
    } else if (language === 'css') {
        commentStart = '/*';
        commentEnd = '*/';
    }
    
    // Monaco já tem isso nativo, mas garantimos que funciona
    editor.getAction('editor.action.commentLine').run();
}

// Função auxiliar para mostrar notificações
function showNotification(message, type) {
    type = type || 'info';
    var notification = document.createElement('div');
    notification.style.cssText = 'position: fixed; top: 20px; right: 20px; padding: 12px 20px; background: #007acc; color: white; border-radius: 4px; z-index: 10000; font-size: 13px; box-shadow: 0 4px 12px rgba(0,0,0,0.3);';
    
    if (type === 'success') {
        notification.style.background = '#28a745';
    } else if (type === 'error') {
        notification.style.background = '#dc3545';
    } else if (type === 'warning') {
        notification.style.background = '#ffc107';
        notification.style.color = '#000';
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(function() {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s';
        setTimeout(function() {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function executar() {
    console.log('executar(): chamado');
    // se o editor já estiver pronto, salva o arquivo atual antes de executar
    if (editor) {
        saveCurrentFile();
        persistFiles();
    }
    let html = '';

    // monta documento HTML combinando index.html + style.css + script.js
    var mainHtml = (getFile('index.html').content || '').trim();
    var cssCode = (getFile('style.css').content || '');
    var jsCode = (getFile('script.js').content || '');

    if (!mainHtml) {
        mainHtml = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Preview</title></head><body></body></html>';
    }

    // prepara CSS e JS para injeção
    var cssBlock = '';
    if (cssCode.trim()) {
        cssBlock = '<style>' + cssCode + '</style>';
    }

    // previne que sequências '</script>' no código JS fechem o <script> prematuramente
    // Escapa corretamente o JavaScript para evitar quebras
    var jsEscaped = jsCode
        .replace(/\\/g, '\\\\')  // Escapa barras invertidas primeiro
        .replace(/<\/script>/gi, '<\\/script>')  // Escapa tags script
        .replace(/`/g, '\\`')  // Escapa template literals
        .replace(/\${/g, '\\${');  // Escapa interpolação de template
    
    var jsBlock = jsCode.trim() ? '<script>' + jsEscaped + '<\\/script>' : '';

    var injection = cssBlock + jsBlock;

    // injeta CSS/JS no <head> se existir, senão no início do <body>
    html = mainHtml;
    var headMatch = html.match(/<head[^>]*>/i);
    if (headMatch) {
        html = html.replace(/<head[^>]*>/i, headMatch[0] + injection);
    } else if (/<body[^>]*>/i.test(html)) {
        html = html.replace(/<body[^>]*>/i, function (m) { return m + injection; });
    } else {
        html = '<!DOCTYPE html><html><head>' + injection + '</head><body>' + html + '</body></html>';
    }

    // salva HTML no localStorage e abre/atualiza preview.html em um pop-up
    try {
        localStorage.setItem('vscodeClone_previewHtml', html);
    } catch (e) {
        console.warn('Não foi possível salvar preview no localStorage:', e);
    }
    var win = window.open('preview.html', 'preview');
    try {
        // força recarregar caso a aba/janela já exista
        if (win && !win.closed) {
            win.location.href = 'preview.html';
        }
    } catch (e) {
        console.warn('Não foi possível recarregar a aba de preview:', e);
    }
}

// =============================
// SALVAR ARQUIVO
// =============================
// (função de salvar manual removida; auto-save é feito via localStorage)

// =============================
// EXPORTAR ZIP
// =============================
function exportarZIP() {
    ensureJSZip(function () {
        if (!ensureEditor()) return;
        // garante que o arquivo atual esteja salvo em "files" e persistido
        saveCurrentFile();
        persistFiles();

        // obtém o conteúdo atual dos 3 arquivos virtuais
        var htmlSource = (getFile('index.html').content || '').trim();
        var cssSource = getFile('style.css').content || '';
        var jsSource = getFile('script.js').content || '';

        // extrai apenas o corpo do HTML para reaproveitar dentro de um template com link/script
        var bodyMatch = htmlSource.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
        var bodyInner = bodyMatch ? bodyMatch[1].trim() : htmlSource;

        // Gera os CDNs das bibliotecas selecionadas para o ZIP
        var cdnLinks = '';
        if (selectedLibraries.react) {
            cdnLinks += '    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>\n';
            cdnLinks += '    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>\n';
            cdnLinks += '    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>\n';
        }
        if (selectedLibraries.vue) {
            cdnLinks += '    <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>\n';
        }
        if (selectedLibraries.svelte) {
            cdnLinks += '    <script src="https://unpkg.com/svelte@4/index.mjs" type="module"></script>\n';
        }
        if (selectedLibraries.tailwind) {
            cdnLinks += '    <script src="https://cdn.tailwindcss.com"></script>\n';
        }
        if (selectedLibraries.bootstrap) {
            cdnLinks += '    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">\n';
            cdnLinks += '    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>\n';
        }
        if (selectedLibraries.threejs) {
            cdnLinks += '    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>\n';
        }

        var indexZip =
            `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Projeto Web</title>
    <link rel="stylesheet" href="style.css" />
${cdnLinks}
  </head>
  <body>
${bodyInner}
    <script src="script.js"></script>
  </body>
</html>`;

    const zip = new JSZip();
        zip.file('index.html', indexZip);
        zip.file('style.css', cssSource);
        zip.file('script.js', jsSource);

    zip.generateAsync({ type: 'blob' }).then(b => {
        const a = document.createElement('a');
        const url = URL.createObjectURL(b);
        a.href = url;
        a.download = 'projeto.zip';
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        });
    });
}

// inicializa listeners declarados de forma segura após o DOM estar pronto
document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('lingua').addEventListener('change', trocarLingua);
    // Botões removidos da toolbar - agora acessíveis via Command Palette
    // Ctrl+Shift+P -> "Executar" ou "Exportar ZIP"
    document.getElementById('btnNewFile').addEventListener('click', novoArquivo);
    document.getElementById('btnDeleteFile').addEventListener('click', excluirArquivoAtual);

    // Listeners do modal de bibliotecas
    var btnLibraryConfirm = document.getElementById('btn-library-confirm');
    var btnLibraryCancel = document.getElementById('btn-library-cancel');

    if (btnLibraryConfirm) {
        btnLibraryConfirm.addEventListener('click', confirmLibrarySelection);
    }

    if (btnLibraryCancel) {
        btnLibraryCancel.addEventListener('click', function () {
            // Se cancelar, usa configuração padrão (sem bibliotecas)
            projectInitialized = true;
            persistFiles();
            hideLibraryModal();
        });
    }

    // Se o projeto não foi inicializado, mostra o modal
    if (!projectInitialized) {
        showLibraryModal();
    }

    // renderiza explorer e tabs iniciais
    renderExplorer();
    renderTabs();
    // Source Control - listeners
    var btnCommit = document.getElementById('btn-commit');
    if (btnCommit) {
        btnCommit.addEventListener('click', fazerCommit);
    }

    var commitMessage = document.getElementById('commit-message');
    if (commitMessage) {
        commitMessage.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                fazerCommit();
            }
        });
    }

    // Activity bar - trocar entre views
    var activityItems = document.querySelectorAll('.activity-item');
    activityItems.forEach(function(item, index) {
        item.addEventListener('click', function() {
            // Remove active de todos
            activityItems.forEach(function(i) {
                i.classList.remove('active');
            });
            // Adiciona active no clicado
            item.classList.add('active');

            // Troca a view baseado no índice
            if (index === 0) {
                // Explorer
                switchView('explorer');
            } else if (index === 1) {
                // Search
                switchView('search');
            } else if (index === 2) {
                // Source Control
                switchView('source-control');
            } else if (index === 3) {
                // Run / Terminal
                toggleTerminal();
            } else if (index === 4) {
                // Extensions
                switchView('extensions');
            }
        });
    });

    // Extension search
    var extensionSearch = document.getElementById('extension-search');
    if (extensionSearch) {
        extensionSearch.addEventListener('input', function() {
            renderExtensions(this.value);
        });
    }

    // renderiza explorer e tabs iniciais
    renderExplorer();
    renderTabs();
    renderSourceControl();
    renderExtensions();
    // Garante que installedExtensions seja um array válido antes de renderizar
    if (!installedExtensions || !Array.isArray(installedExtensions)) {
        installedExtensions = [];
    }
    renderInstalledExtensionsActivity();
    initializeExtensions();
    
    // Inicializa novas funcionalidades
    initCommandPalette();
    initSearch();
    initSettings();
    initTerminal();
    initMenuBar();
    initKeyboardShortcuts();
    updateStatusBar();
    
    console.log('vscodemod: script loaded');
});

// =============================
// COMMAND PALETTE
// =============================
var commandPaletteVisible = false;
var commandPaletteSelectedIndex = 0;
var commandPaletteCommands = [];

function initCommandPalette() {
    var palette = document.getElementById('command-palette');
    var input = document.getElementById('command-palette-input');
    var results = document.getElementById('command-palette-results');
    
    if (!palette || !input || !results) return;
    
    // Comandos disponíveis
    commandPaletteCommands = [
        { id: 'new-file', label: 'Novo Arquivo', icon: 'codicon-new-file', action: novoArquivo },
        { id: 'open-file', label: 'Abrir Arquivo', icon: 'codicon-folder-opened', action: function() { showNotification('Funcionalidade em desenvolvimento', 'info'); } },
        { id: 'save-file', label: 'Salvar', icon: 'codicon-save', action: function() { saveCurrentFile(); persistFiles(); showNotification('Arquivo salvo', 'success'); } },
        { id: 'format', label: 'Formatar Documento', icon: 'codicon-symbol-color', action: formatCode },
        { id: 'toggle-sidebar', label: 'Alternar Barra Lateral', icon: 'codicon-layout-sidebar-left', action: toggleSidebar },
        { id: 'toggle-terminal', label: 'Alternar Terminal', icon: 'codicon-terminal', action: toggleTerminal },
        { id: 'open-settings', label: 'Abrir Configurações', icon: 'codicon-settings-gear', action: function() { switchView('settings'); } },
        { id: 'toggle-theme', label: 'Alternar Tema', icon: 'codicon-color-mode', action: toggleTheme },
        { id: 'export-zip', label: 'Exportar ZIP', icon: 'codicon-cloud-download', action: exportarZIP },
        { id: 'execute', label: 'Executar', icon: 'codicon-play', action: executar }
    ];
    
    input.addEventListener('input', function() {
        filterCommandPalette(this.value);
    });
    
    input.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            commandPaletteSelectedIndex = Math.min(commandPaletteSelectedIndex + 1, commandPaletteCommands.length - 1);
            renderCommandPalette();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            commandPaletteSelectedIndex = Math.max(commandPaletteSelectedIndex - 1, 0);
            renderCommandPalette();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (commandPaletteCommands[commandPaletteSelectedIndex]) {
                commandPaletteCommands[commandPaletteSelectedIndex].action();
                hideCommandPalette();
            }
        } else if (e.key === 'Escape') {
            hideCommandPalette();
        }
    });
    
    // Filtra arquivos também
    input.addEventListener('input', function() {
        var query = this.value.toLowerCase();
        if (query.startsWith('>')) {
            // Comandos
            filterCommandPalette(query.substring(1));
        } else {
            // Busca de arquivos
            filterFilePalette(query);
        }
    });
}

function showCommandPalette() {
    var palette = document.getElementById('command-palette');
    var input = document.getElementById('command-palette-input');
    if (palette && input) {
        commandPaletteVisible = true;
        palette.style.display = 'block';
        input.value = '';
        input.focus();
        commandPaletteSelectedIndex = 0;
        filterCommandPalette('');
    }
}

function hideCommandPalette() {
    var palette = document.getElementById('command-palette');
    if (palette) {
        commandPaletteVisible = false;
        palette.style.display = 'none';
    }
}

function filterCommandPalette(query) {
    query = query.toLowerCase();
    var filtered = commandPaletteCommands.filter(function(cmd) {
        return cmd.label.toLowerCase().includes(query);
    });
    
    commandPaletteCommands = filtered;
    commandPaletteSelectedIndex = 0;
    renderCommandPalette();
}

function filterFilePalette(query) {
    var fileNames = Object.keys(files);
    var filtered = fileNames.filter(function(name) {
        return name.toLowerCase().includes(query);
    });
    
    commandPaletteCommands = filtered.map(function(name) {
        return {
            id: 'open-' + name,
            label: name,
            icon: 'codicon-file',
            action: function() { setActiveFile(name); hideCommandPalette(); }
        };
    });
    
    commandPaletteSelectedIndex = 0;
    renderCommandPalette();
}

function renderCommandPalette() {
    var results = document.getElementById('command-palette-results');
    if (!results) return;
    
    results.innerHTML = '';
    commandPaletteCommands.forEach(function(cmd, index) {
        var item = document.createElement('div');
        item.className = 'command-palette-item' + (index === commandPaletteSelectedIndex ? ' selected' : '');
        item.innerHTML = '<i class="codicon ' + cmd.icon + '"></i><span>' + cmd.label + '</span>';
        item.addEventListener('click', function() {
            cmd.action();
            hideCommandPalette();
        });
        results.appendChild(item);
    });
}

// =============================
// SEARCH & REPLACE
// =============================
var searchResults = [];
var currentSearchIndex = -1;

function initSearch() {
    var searchInput = document.getElementById('search-input');
    var replaceInput = document.getElementById('replace-input');
    var replaceToggle = document.getElementById('search-replace-toggle');
    var replaceGroup = document.getElementById('search-replace-group');
    var searchNext = document.getElementById('search-next');
    var searchPrev = document.getElementById('search-prev');
    var searchReplace = document.getElementById('search-replace');
    var searchReplaceAll = document.getElementById('search-replace-all');
    
    if (replaceToggle && replaceGroup) {
        replaceToggle.addEventListener('click', function() {
            if (replaceGroup.style.display === 'none') {
                replaceGroup.style.display = 'block';
                replaceToggle.innerHTML = '<i class="codicon codicon-chevron-up"></i>';
            } else {
                replaceGroup.style.display = 'none';
                replaceToggle.innerHTML = '<i class="codicon codicon-chevron-down"></i>';
            }
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            performSearch(this.value);
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                if (e.shiftKey) {
                    findPrevious();
                } else {
                    findNext();
                }
            }
        });
    }
    
    if (searchNext) searchNext.addEventListener('click', findNext);
    if (searchPrev) searchPrev.addEventListener('click', findPrevious);
    if (searchReplace) searchReplace.addEventListener('click', replaceCurrent);
    if (searchReplaceAll) searchReplaceAll.addEventListener('click', replaceAll);
}

function performSearch(query) {
    if (!ensureEditor() || !query) {
        searchResults = [];
        renderSearchResults();
        return;
    }
    
    var model = editor.getModel();
    if (!model) return;
    
    var caseSensitive = document.getElementById('search-case-sensitive')?.checked || false;
    var wholeWord = document.getElementById('search-whole-word')?.checked || false;
    var useRegex = document.getElementById('search-regex')?.checked || false;
    
    var searchOptions = {
        caseSensitive: caseSensitive,
        wholeWord: wholeWord,
        isRegex: useRegex
    };
    
    var matches = model.findMatches(query, false, useRegex, caseSensitive, null, true);
    searchResults = matches;
    currentSearchIndex = matches.length > 0 ? 0 : -1;
    
    if (matches.length > 0 && currentSearchIndex >= 0) {
        var match = matches[currentSearchIndex];
        editor.setPosition(match.range.getStartPosition());
        editor.revealRangeInCenter(match.range);
        editor.setSelections([match.range]);
    }
    
    renderSearchResults();
}

function findNext() {
    if (searchResults.length === 0) return;
    currentSearchIndex = (currentSearchIndex + 1) % searchResults.length;
    highlightSearchResult();
}

function findPrevious() {
    if (searchResults.length === 0) return;
    currentSearchIndex = (currentSearchIndex - 1 + searchResults.length) % searchResults.length;
    highlightSearchResult();
}

function highlightSearchResult() {
    if (!ensureEditor() || currentSearchIndex < 0 || currentSearchIndex >= searchResults.length) return;
    var match = searchResults[currentSearchIndex];
    editor.setPosition(match.range.getStartPosition());
    editor.revealRangeInCenter(match.range);
    editor.setSelections([match.range]);
}

function replaceCurrent() {
    if (!ensureEditor() || currentSearchIndex < 0) return;
    var replaceInput = document.getElementById('replace-input');
    if (!replaceInput) return;
    
    var model = editor.getModel();
    var match = searchResults[currentSearchIndex];
    var replaceText = replaceInput.value;
    
    model.pushEditOperations([], [{
        range: match.range,
        text: replaceText
    }], function() { return null; });
    
    performSearch(document.getElementById('search-input')?.value || '');
}

function replaceAll() {
    if (!ensureEditor() || searchResults.length === 0) return;
    var replaceInput = document.getElementById('replace-input');
    if (!replaceInput) return;
    
    var model = editor.getModel();
    var replaceText = replaceInput.value;
    var operations = searchResults.map(function(match) {
        return {
            range: match.range,
            text: replaceText
        };
    });
    
    model.pushEditOperations([], operations.map(function(op) {
        return {
            range: op.range,
            text: op.text
        };
    }), function() { return null; });
    
    showNotification(searchResults.length + ' ocorrências substituídas', 'success');
    performSearch(document.getElementById('search-input')?.value || '');
}

function renderSearchResults() {
    var resultsDiv = document.getElementById('search-results');
    if (!resultsDiv) return;
    
    if (searchResults.length === 0) {
        resultsDiv.innerHTML = '<div class="search-result-item">Nenhum resultado encontrado</div>';
        return;
    }
    
    resultsDiv.innerHTML = '<div class="search-result-item">' + searchResults.length + ' resultado(s) encontrado(s)</div>';
}

// =============================
// SETTINGS
// =============================
function initSettings() {
    var fontSize = document.getElementById('setting-font-size');
    var tabSize = document.getElementById('setting-tab-size');
    var wordWrap = document.getElementById('setting-word-wrap');
    var minimap = document.getElementById('setting-minimap');
    var lineNumbers = document.getElementById('setting-line-numbers');
    var theme = document.getElementById('setting-theme');
    
    // Carrega configurações salvas
    var savedSettings = localStorage.getItem('vscode-clone-settings');
    if (savedSettings) {
        try {
            var settings = JSON.parse(savedSettings);
            if (fontSize) fontSize.value = settings.fontSize || 14;
            if (tabSize) tabSize.value = settings.tabSize || 2;
            if (wordWrap) wordWrap.checked = settings.wordWrap || false;
            if (minimap) minimap.checked = settings.minimap !== false;
            if (lineNumbers) lineNumbers.checked = settings.lineNumbers !== false;
            if (theme) theme.value = settings.theme || 'vs-dark';
            applySettings(settings);
        } catch (e) {
            console.error('Erro ao carregar configurações:', e);
        }
    }
    
    if (fontSize) {
        fontSize.addEventListener('change', function() {
            saveAndApplySettings();
        });
    }
    
    if (tabSize) {
        tabSize.addEventListener('change', function() {
            saveAndApplySettings();
        });
    }
    
    if (wordWrap) {
        wordWrap.addEventListener('change', function() {
            saveAndApplySettings();
        });
    }
    
    if (minimap) {
        minimap.addEventListener('change', function() {
            saveAndApplySettings();
        });
    }
    
    if (lineNumbers) {
        lineNumbers.addEventListener('change', function() {
            saveAndApplySettings();
        });
    }
    
    if (theme) {
        theme.addEventListener('change', function() {
            saveAndApplySettings();
        });
    }
}

function saveAndApplySettings() {
    var settings = {
        fontSize: parseInt(document.getElementById('setting-font-size')?.value || 14),
        tabSize: parseInt(document.getElementById('setting-tab-size')?.value || 2),
        wordWrap: document.getElementById('setting-word-wrap')?.checked || false,
        minimap: document.getElementById('setting-minimap')?.checked !== false,
        lineNumbers: document.getElementById('setting-line-numbers')?.checked !== false,
        theme: document.getElementById('setting-theme')?.value || 'vs-dark'
    };
    
    localStorage.setItem('vscode-clone-settings', JSON.stringify(settings));
    applySettings(settings);
}

function applySettings(settings) {
    if (!ensureEditor() || !window.monaco) return;
    
    editor.updateOptions({
        fontSize: settings.fontSize || 14,
        tabSize: settings.tabSize || 2,
        wordWrap: settings.wordWrap ? 'on' : 'off',
        minimap: { enabled: settings.minimap !== false },
        lineNumbers: settings.lineNumbers !== false ? 'on' : 'off'
    });
    
    if (window.monaco.editor) {
        window.monaco.editor.setTheme(settings.theme || 'vs-dark');
    }
}

// =============================
// TERMINAL
// =============================
var terminalHistory = [];
var terminalHistoryIndex = -1;

function initTerminal() {
    var terminalInput = document.getElementById('terminal-input');
    var terminalOutput = document.getElementById('terminal-output');
    var terminalClose = document.getElementById('terminal-close');
    
    if (terminalClose) {
        terminalClose.addEventListener('click', function() {
            toggleTerminal();
        });
    }
    
    if (terminalInput) {
        terminalInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                var command = this.value.trim();
                if (command) {
                    executeTerminalCommand(command);
                    terminalHistory.push(command);
                    terminalHistoryIndex = terminalHistory.length;
                    this.value = '';
                }
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (terminalHistoryIndex > 0) {
                    terminalHistoryIndex--;
                    this.value = terminalHistory[terminalHistoryIndex];
                }
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (terminalHistoryIndex < terminalHistory.length - 1) {
                    terminalHistoryIndex++;
                    this.value = terminalHistory[terminalHistoryIndex] || '';
                } else {
                    terminalHistoryIndex = terminalHistory.length;
                    this.value = '';
                }
            }
        });
    }
    
    addTerminalOutput('Terminal iniciado. Digite "help" para ver os comandos disponíveis.\n');
}

function toggleTerminal() {
    var terminalPanel = document.getElementById('terminal-panel');
    if (terminalPanel) {
        if (terminalPanel.style.display === 'none') {
            terminalPanel.style.display = 'flex';
            var input = document.getElementById('terminal-input');
            if (input) input.focus();
        } else {
            terminalPanel.style.display = 'none';
        }
    }
}

function executeTerminalCommand(command) {
    addTerminalOutput('$ ' + command + '\n');
    
    var parts = command.split(' ');
    var cmd = parts[0].toLowerCase();
    var args = parts.slice(1);
    
    switch (cmd) {
        case 'help':
            addTerminalOutput('Comandos disponíveis:\n');
            addTerminalOutput('  help - Mostra esta ajuda\n');
            addTerminalOutput('  clear - Limpa o terminal\n');
            addTerminalOutput('  files - Lista os arquivos do projeto\n');
            addTerminalOutput('  open <arquivo> - Abre um arquivo\n');
            addTerminalOutput('  theme <dark|light> - Altera o tema\n');
            break;
        case 'clear':
            var output = document.getElementById('terminal-output');
            if (output) output.innerHTML = '';
            break;
        case 'files':
            var fileList = Object.keys(files).join(', ');
            addTerminalOutput('Arquivos: ' + fileList + '\n');
            break;
        case 'open':
            if (args.length > 0) {
                var fileName = args[0];
                if (files[fileName]) {
                    setActiveFile(fileName);
                    addTerminalOutput('Arquivo "' + fileName + '" aberto.\n');
                } else {
                    addTerminalOutput('Arquivo não encontrado: ' + fileName + '\n');
                }
            } else {
                addTerminalOutput('Uso: open <arquivo>\n');
            }
            break;
        case 'theme':
            if (args.length > 0) {
                var theme = args[0] === 'light' ? 'vs' : 'vs-dark';
                if (window.monaco && window.monaco.editor) {
                    window.monaco.editor.setTheme(theme);
                    var themeSelect = document.getElementById('setting-theme');
                    if (themeSelect) themeSelect.value = theme;
                    saveAndApplySettings();
                    addTerminalOutput('Tema alterado para: ' + args[0] + '\n');
                }
            } else {
                addTerminalOutput('Uso: theme <dark|light>\n');
            }
            break;
        default:
            addTerminalOutput('Comando não reconhecido: ' + cmd + '. Digite "help" para ver os comandos.\n');
    }
}

function addTerminalOutput(text) {
    var output = document.getElementById('terminal-output');
    if (output) {
        output.textContent += text;
        output.scrollTop = output.scrollHeight;
    }
}

// =============================
// MENU BAR
// =============================
function initMenuBar() {
    var menuItems = document.querySelectorAll('.menubar-menu-item[data-action]');
    menuItems.forEach(function(item) {
        item.addEventListener('click', function() {
            var action = this.getAttribute('data-action');
            handleMenuAction(action);
        });
    });
}

function handleMenuAction(action) {
    switch (action) {
        case 'new-file':
            novoArquivo();
            break;
        case 'open-file':
            showNotification('Funcionalidade em desenvolvimento', 'info');
            break;
        case 'save-file':
            saveCurrentFile();
            persistFiles();
            showNotification('Arquivo salvo', 'success');
            break;
        case 'undo':
            if (ensureEditor()) editor.trigger('keyboard', 'undo', null);
            break;
        case 'redo':
            if (ensureEditor()) editor.trigger('keyboard', 'redo', null);
            break;
        case 'find':
            switchView('search');
            setTimeout(function() {
                var searchInput = document.getElementById('search-input');
                if (searchInput) searchInput.focus();
            }, 100);
            break;
        case 'replace':
            switchView('search');
            setTimeout(function() {
                var replaceToggle = document.getElementById('search-replace-toggle');
                if (replaceToggle) replaceToggle.click();
                var searchInput = document.getElementById('search-input');
                if (searchInput) searchInput.focus();
            }, 100);
            break;
        case 'format':
            formatCode();
            break;
        case 'command-palette':
            showCommandPalette();
            break;
        case 'quick-open':
            showCommandPalette();
            break;
        case 'toggle-terminal':
            toggleTerminal();
            break;
        case 'toggle-sidebar':
            toggleSidebar();
            break;
        case 'open-settings':
            switchView('settings');
            break;
        case 'toggle-theme':
            toggleTheme();
            break;
        case 'export-zip':
            exportarZIP();
            break;
    }
}

function toggleSidebar() {
    var sidebar = document.getElementById('sidebar');
    if (sidebar) {
        if (sidebar.style.display === 'none') {
            sidebar.style.display = 'flex';
        } else {
            sidebar.style.display = 'none';
        }
    }
}

function toggleTheme() {
    var themeSelect = document.getElementById('setting-theme');
    if (themeSelect) {
        var currentTheme = themeSelect.value;
        var newTheme = currentTheme === 'vs-dark' ? 'vs' : 'vs-dark';
        themeSelect.value = newTheme;
        saveAndApplySettings();
    }
}

// =============================
// KEYBOARD SHORTCUTS
// =============================
function initKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl+Shift+P - Command Palette
        if (e.ctrlKey && e.shiftKey && e.key === 'P') {
            e.preventDefault();
            showCommandPalette();
        }
        // Ctrl+P - Quick Open
        else if (e.ctrlKey && e.key === 'p' && !e.shiftKey) {
            e.preventDefault();
            showCommandPalette();
        }
        // Ctrl+F - Find
        else if (e.ctrlKey && e.key === 'f' && !e.shiftKey) {
            e.preventDefault();
            switchView('search');
            setTimeout(function() {
                var searchInput = document.getElementById('search-input');
                if (searchInput) searchInput.focus();
            }, 100);
        }
        // Ctrl+H - Replace
        else if (e.ctrlKey && e.key === 'h') {
            e.preventDefault();
            switchView('search');
            setTimeout(function() {
                var replaceToggle = document.getElementById('search-replace-toggle');
                if (replaceToggle) replaceToggle.click();
                var searchInput = document.getElementById('search-input');
                if (searchInput) searchInput.focus();
            }, 100);
        }
        // Ctrl+` - Terminal
        else if (e.ctrlKey && e.key === '`') {
            e.preventDefault();
            toggleTerminal();
        }
        // Ctrl+B - Toggle Sidebar
        else if (e.ctrlKey && e.key === 'b') {
            e.preventDefault();
            toggleSidebar();
        }
        // Ctrl+S - Save
        else if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            saveCurrentFile();
            persistFiles();
            showNotification('Arquivo salvo', 'success');
        }
        // Ctrl+N - New File
        else if (e.ctrlKey && e.key === 'n') {
            e.preventDefault();
            novoArquivo();
        }
        // Shift+Alt+F - Format
        else if (e.shiftKey && e.altKey && e.key === 'F') {
            e.preventDefault();
            formatCode();
        }
        // Escape - Close modals
        else if (e.key === 'Escape') {
            if (commandPaletteVisible) {
                hideCommandPalette();
            }
        }
    });
}

// =============================
// STATUS BAR
// =============================
function updateStatusBar() {
    if (!ensureEditor()) return;
    
    var model = editor.getModel();
    if (!model) return;
    
    var position = editor.getPosition();
    if (position) {
        var positionEl = document.getElementById('status-position');
        if (positionEl) {
            positionEl.textContent = 'Ln ' + position.lineNumber + ', Col ' + position.column;
        }
    }
    
    var fileEl = document.getElementById('status-file');
    if (fileEl) {
        fileEl.textContent = currentFile;
    }
    
    var languageEl = document.getElementById('status-language');
    if (languageEl) {
        var lang = getLanguageFromFile(currentFile);
        languageEl.textContent = lang.toUpperCase();
    }
    
    // Atualiza quando o cursor se move
    editor.onDidChangeCursorPosition(function() {
        updateStatusBar();
    });
}

function getLanguageFromFile(fileName) {
    var ext = fileName.split('.').pop().toLowerCase();
    var langMap = {
        'html': 'HTML',
        'css': 'CSS',
        'js': 'JavaScript',
        'json': 'JSON',
        'md': 'Markdown'
    };
    return langMap[ext] || 'Texto';
}
