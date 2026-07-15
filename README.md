# Site — Eduardo Victor (Portfólio de Marketing & Social Media)

Guia rápido para editar o conteúdo e colocar o site no ar.

## 1. Estrutura dos arquivos

```
index.html          → Página principal (Home, Quem sou, O que faço, Portfólio, Fale comigo)
blog.html            → Página de listagem do blog
blog-post-1.html      → Artigo de exemplo 1
blog-post-2.html      → Artigo de exemplo 2
blog-post-3.html      → Artigo de exemplo 3
css/style.css         → Todo o visual do site (cores, fontes, espaçamentos)
js/script.js          → Menu mobile, animações e envio do formulário
images/                → Imagens placeholder (troque pelas suas)
```

Todo o site foi escrito à mão em HTML e CSS puro (sem frameworks), então qualquer editor de
texto serve para editar — mesmo o Bloco de Notas. Recomendo o **VS Code** (gratuito) por ter
realce de sintaxe.

## 2. Como editar o conteúdo

Abra o arquivo `.html` da página desejada e procure o texto — ele está exatamente como aparece
no site. Alguns pontos de atenção:

- **Textos marcados com `[X]`**: são números que você preencheu por mim como espaço reservado
  (ex: "`[X]+` anos de mercado" na seção Quem sou). Troque pelos números reais.
- **Comentários `<!-- EDITAR: ... -->`**: espalhados pelo código, indicam exatamente o que trocar
  naquele trecho (ex: link do Instagram, número de WhatsApp, texto da bio).
- **Bio da seção "Quem sou"**: não consegui ler o conteúdo do seu LinkedIn diretamente (o
  LinkedIn bloqueia acesso automático de robôs/IA a perfis), então escrevi um texto-base
  alinhado ao tom do site. Revise e ajuste com sua trajetória e conquistas reais antes de publicar.

## 3. Como trocar as imagens (placeholders)

Todas as imagens do site são placeholders em SVG (com o nome do que deve entrar ali e o
tamanho recomendado, ex: `800 × 1000 PX`). Para trocar:

1. Prepare sua imagem real com proporção parecida com a indicada no placeholder.
2. Salve-a dentro da pasta `images/` (ex: `foto-perfil.jpg`, `case-01.jpg`).
3. No arquivo `.html`, troque o `src="images/placeholder-xxx.svg"` pelo novo caminho,
   por exemplo: `src="images/foto-perfil.jpg"`.
4. Sempre mantenha um texto curto e descritivo no `alt="..."` da imagem (ajuda no SEO e
   na acessibilidade).

## 4. Como adicionar um novo case no Portfólio

No `index.html`, dentro da seção `<div class="portfolio-grid">`, duplique um bloco inteiro
`<a class="portfolio-card">...</a>`, cole logo abaixo, e troque a imagem, a categoria
(`portfolio-card__cat`), o título (`portfolio-card__title`) e o link (`href`).

## 5. Como publicar um novo artigo no Blog

1. Duplique o arquivo `blog-post-3.html` e renomeie para `blog-post-4.html`.
2. Abra o novo arquivo e troque: título, data, categoria, tempo de leitura, imagem de capa
   e o conteúdo dentro de `<article class="article-body">`.
3. Ajuste os links "artigo anterior / próximo artigo" no rodapé do artigo, se quiser manter
   a navegação sequencial.
4. Abra `blog.html` e duplique um bloco `<a class="blog-card">...</a>`, apontando o `href`
   para `blog-post-4.html`, com a nova imagem, categoria, título e resumo.

## 6. Como trocar as cores e fontes do site inteiro

Abra `css/style.css` e vá até o topo do arquivo, no bloco `:root { ... }` (seção "2. TOKENS").
Todas as cores do site são controladas por ali:

```css
--petroleo: #004F70;   /* azul principal */
--sinal: #FB5F2E;      /* laranja de destaque */
```

Trocar esses dois valores muda a cor em todo o site automaticamente — não é preciso editar
nada mais.

## 7. Configurar o formulário de contato (para receber no seu e-mail)

Como este é um site estático (sem servidor próprio), o formulário usa o serviço gratuito
**Formspree** para entregar as respostas na sua caixa de entrada. Passo a passo:

1. Acesse **https://formspree.io** e crie uma conta gratuita com o e-mail
   `eduardovictormkt@gmail.com`.
2. Crie um novo formulário ("New Form") e copie o **ID** que ele gerar
   (algo como `xzznbqkp`).
3. Abra `index.html`, procure por:
   ```html
   <form id="contact-form" class="contact__form" action="https://formspree.io/f/SEU_ID_AQUI" ...>
   ```
4. Troque `SEU_ID_AQUI` pelo ID copiado. Exemplo final:
   ```html
   action="https://formspree.io/f/xzznbqkp"
   ```
5. Salve, publique o site (veja passo 8) e envie um teste pelo próprio formulário — o
   Formspree pede uma confirmação por e-mail na primeira mensagem recebida.

O plano gratuito do Formspree permite um volume mensal de envios que costuma ser mais do
que suficiente para um formulário de contato pessoal. Se preferir outra ferramenta (Web3Forms,
EmailJS, ou o sistema de formulários nativo da Netlify), a mesma lógica se aplica: troque o
`action` do `<form>` pelo endpoint indicado pelo serviço escolhido.

## 8. Como publicar o site (deixá-lo no ar)

A forma mais simples, sem precisar mexer em código, é usando a **Netlify** (gratuita):

1. Acesse **https://app.netlify.com/drop**
2. Arraste a pasta inteira do site (a pasta que contém `index.html`, `css`, `js`, `images`)
   para dentro da área indicada na página.
3. Em segundos, a Netlify gera um link público (algo como `nome-aleatorio.netlify.app`)
   onde o site já fica acessível para qualquer pessoa.
4. Para usar um domínio próprio (ex: `eduardovictor.com.br`), vá em **Site settings → Domain
   management** e siga as instruções para conectar seu domínio.
5. Sempre que quiser atualizar o site, é só arrastar a pasta atualizada novamente na mesma tela.

**Alternativa:** o **GitHub Pages** também é gratuito e muito usado, mas exige criar uma conta
no GitHub e subir os arquivos em um repositório — um passo a mais, porém igualmente simples.
Se preferir esse caminho, posso te guiar também.

## 9. Testando antes de publicar

Para visualizar o site no seu computador antes de publicar, basta dar duplo clique no arquivo
`index.html` — ele abre direto no navegador. Algumas funções (como o envio real do formulário)
só funcionam depois que o site estiver publicado com o Formspree configurado.
