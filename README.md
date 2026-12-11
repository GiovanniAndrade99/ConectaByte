# ConectaByte
// Tony lindo 
Landing page institucional da ConectaByte, desenvolvida para apresentar serviços digitais a empresas de Agudos e região. O site reúne informações sobre soluções, pacotes, processo de atendimento e canais de contato em uma experiência responsiva e sem dependências de runtime.

## Visão geral

- **Tipo:** site estático (HTML, CSS e JavaScript nativos)
- **Idioma:** português do Brasil
- **Build:** não necessário
- **Diretório publicado:** `public/`
- **Páginas:** página inicial e aviso de privacidade e cookies

A página inicial apresenta serviços, diferenciais, suporte, pacotes, processo de trabalho, equipe, região atendida, perguntas frequentes e formulário de contato. O formulário prepara uma mensagem e encaminha o visitante ao WhatsApp; não há envio para um backend próprio.

## Começar localmente

Não é necessário instalar dependências. Na raiz do repositório, inicie um servidor HTTP local:

```powershell
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

Depois, acesse <http://localhost:8000>. Se o comando `python` não estiver disponível, use `py -m http.server 8000 --bind 127.0.0.1 --directory public` no Windows.

Mantenha o `--bind 127.0.0.1`: sem ele o servidor escuta em todas as interfaces de rede e qualquer pessoa na mesma rede (Wi-Fi de café, escritório) consegue abrir os arquivos servidos.

Sirva o conteúdo por HTTP em vez de abrir os arquivos diretamente no navegador. Isso permite validar os caminhos dos recursos e o comportamento da página como em uma hospedagem real.

## Estrutura do projeto

```
.
├── public/                    # Raiz do site publicado
│   ├── index.html             # Landing page
│   ├── privacidade.html       # Informações sobre privacidade e cookies
│   ├── 404.html               # Página não encontrada (estilos em assets/404.css)
│   ├── robots.txt             # Instruções para buscadores
│   ├── sitemap.xml            # Lista de páginas para buscadores
│   ├── _headers               # Cabeçalhos para hosts compatíveis
│   ├── .well-known/
│   │   └── security.txt       # Canal de contato de segurança
│   └── assets/
│       ├── boot.js            # Inicialização e estado de carregamento
│       ├── site.js            # Interações da página inicial
│       ├── privacidade.js     # Preferências de cookies
│       ├── site.css           # Estilos da página inicial
│       ├── privacidade.css    # Estilos da página de privacidade
│       ├── fonts.css          # Fontes locais
│       ├── fonts/             # Arquivos WOFF2
│       └── favicon.svg        # Ícone do site
├── assets/                    # Materiais de apoio do projeto
├── .gitignore
└── README.md
```

## Publicação

A publicação deve enviar **somente o conteúdo da pasta `public/`**. O repositório não exige comando de build.

### Cloudflare Pages ou Netlify

Configure o projeto com estes valores:

| Configuração | Valor |
| --- | --- |
| Diretório de publicação | `public` |
| Comando de build | deixar vazio |
| Diretório raiz do projeto | raiz do repositório |

O arquivo `public/_headers` define cabeçalhos em provedores que reconhecem esse formato. Confirme na documentação e nas configurações do provedor que as regras estão sendo aplicadas após o deploy.

### Domínio

O endereço `https://conectabyte.com.br` aparece nas metatags e no JSON-LD de `index.html`, no `canonical` de `privacidade.html`, em `robots.txt` e em `sitemap.xml`. Se o site for publicado em outro domínio, atualize todos. A imagem de prévia de links é `public/assets/og-image.png` (1200×630).

## Segurança e manutenção

- O arquivo `public/_headers` concentra a Content Security Policy (CSP) e outros cabeçalhos de segurança. Uma cópia da CSP também está nos metadados das páginas HTML para hosts que ignoram `_headers`. Ao alterar a política, mantenha as cópias sincronizadas; `frame-ancestors` só funciona como cabeçalho HTTP.
- A CSP restringe scripts e estilos a arquivos locais. Mantenha JavaScript e CSS em `public/assets/`; evite scripts, estilos e atributos inline.
- A política Trusted Types está ativa. No JavaScript, construa conteúdo com APIs do DOM, como `document.createElement`, `textContent` e `replaceChildren`; não use `innerHTML`.
- Todo arquivo em `public/` é acessível aos visitantes. Não coloque credenciais, tokens, chaves privadas ou dados confidenciais nessa pasta.
- O formulário de contato usa o WhatsApp e não armazena os dados em um servidor da ConectaByte.
- O aviso de privacidade informa o funcionamento dos cookies e permite aceitar ou recusar o Google Analytics. O ID de medição fica em `public/assets/analytics.js` (vazio = desligado).

## Alterações no site

1. Edite o HTML da página correspondente em `public/`.
2. Mantenha os estilos em `public/assets/site.css` ou `public/assets/privacidade.css`.
3. Mantenha os comportamentos em arquivos JavaScript externos dentro de `public/assets/`.
4. Ao adicionar um recurso externo, revise a CSP em `public/_headers` e nas duas páginas HTML. Permita somente as origens realmente necessárias.
5. Confira as páginas inicial e de privacidade em uma janela de navegador, incluindo navegação, layout responsivo e links de contato, antes de publicar.

## Relato de vulnerabilidade

Consulte `public/.well-known/security.txt` para encontrar o canal indicado para comunicações relacionadas à segurança do site.
