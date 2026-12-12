# Mark Solutions

Site comercial de um estúdio de desenvolvimento sob medida. A página inicial apresenta serviços, ideias por segmento, processo e briefing. A página `dist/portfolio.html` está pronta para receber a curadoria de projetos.

## Arquivos do site

| Arquivo | Conteúdo |
| --- | --- |
| [Página inicial](dist/index.html) | Serviços, exemplos por segmento e formulário de briefing. |
| [Portfólio](dist/portfolio.html) | Página reservada para a seleção de projetos. |
| [CSS](dist/assets/site.css) | Identidade visual e layout responsivo. |
| [JavaScript](dist/assets/site.js) | Menu móvel e geração do briefing para o WhatsApp. |
| [Configuração do Vercel](vercel.json) | Publicação dos arquivos de `dist/`. |

## Visualizar localmente

Com o Node.js instalado, abra o terminal na raiz do repositório e execute o comando abaixo.

```sh
npx serve dist
```

Abra a URL que aparecer no terminal. O site é estático e pode ser publicado diretamente a partir de `dist/`.

## Publicar no Vercel

1. Abra o painel do Vercel e escolha **Add New → Project**.
2. Importe **EduardoMarkR/site-Mark-Solutions** pela integração com o GitHub. Use a raiz do repositório como **Root Directory**.
3. Clique em **Deploy**. O arquivo `vercel.json` define **Other** como framework e publica a pasta `dist/` diretamente. As etapas de instalação e compilação ficam vazias.
4. Abra a URL gerada e confira a página inicial, a aba Portfólio e o botão de WhatsApp no briefing.

Para uso comercial, use um plano Vercel que permita essa finalidade, como o Pro. O plano Hobby é reservado para uso pessoal ou não comercial. [Termos do Vercel](https://vercel.com/legal/terms)

## Briefing

O formulário monta a mensagem no navegador. O visitante pode revisar, copiar, baixar ou abrir a conversa de WhatsApp com a mensagem preenchida. Para trocar o número comercial, edite `whatsapp` em `dist/assets/site.js`.

## Identidade visual

- **Monograma.** O M geométrico funciona também em tamanho pequeno. O arquivo `dist/assets/mark.svg` é o símbolo e favicon.
- **Paleta.** Grafite `#0c0e0d` como fundo, verde-lima `#c5fa53` em chamadas à ação e marfim `#f4f5ec` nos títulos.
- **Tipografia.** Space Grotesk nos títulos e DM Sans na leitura e nos controles, com fallback para fontes do sistema.
- **Arte de abertura.** `dist/assets/hero.jpg`, criada com o gerador de imagens integrado.

### Prompt da arte

> Premium abstract 3D hero artwork for a Brazilian bespoke digital studio website. Square crop. One large sculptural angular M monogram made of twin interlocking beveled ribbons of luminous acid-lime green translucent glass and graphite metal, hovering diagonally in deep black-green studio space. Subtle green spotlight and fine hairline grid on the floor, restrained grain and reflections. The M is readable as a sculptural form, fully visible with space around it, broad muscular facets. Charcoal near-black edges, acid lime #c4ff43, high-end product photography, cinematic hard light, sharp geometry. No letters other than the abstract M, no text, no UI, no watermarks.
