# leomarotta.github.io

Site pessoal de Leonardo Marotta, engenheiro de software. Reúne experiência profissional, projetos, formação e contato em uma página só, em português e inglês.

**[Ver o site](https://leomarotta.github.io)**

![Abertura do site, com nome e apresentação sobre fundo verde-escuro](docs/preview.png)

## O que o site faz

- **Dois idiomas.** Abre no idioma do navegador e lembra a escolha de quem visita. Todo texto existe em português e inglês: se faltar um deles, o projeto não compila.
- **Busca por ferramenta.** Ao escolher Java, AWS ou outra ferramenta, a página destaca os trabalhos e projetos em que ela foi usada e mostra a contagem.
- **Computador e celular.** O layout se adapta à largura da tela, com contraste de leitura verificado e respeito à preferência por menos animação.

## Tecnologias

| Parte | Escolha |
|---|---|
| Interface | Angular 22, com componentes standalone e signals |
| Linguagem | TypeScript |
| Estilo | CSS puro, com as cores em variáveis |
| Testes | Vitest e jsdom |
| Hospedagem | GitHub Pages |

Não há biblioteca de componentes, roteador nem back-end: é uma página estática, e o código fica pequeno de propósito.

## Como rodar

É preciso ter o [Node.js](https://nodejs.org/) 22.22.3 ou mais recente da linha 22, ou 24.15 ou mais recente da linha 24.

```bash
git clone https://github.com/LeoMarotta/leomarotta.github.io.git
cd leomarotta.github.io
npm install
npm start
```

O site abre em `http://localhost:4200` e recarrega a cada alteração.

| Comando | O que faz |
|---|---|
| `npm start` | Servidor de desenvolvimento |
| `npm test` | Testes automáticos |
| `npm run build` | Versão de produção, em `dist/` |
| `npm run deploy` | Compila e publica no GitHub Pages |

## Organização do código

```text
src/
├── styles.css         cores, tipografia e layout
└── app/
    ├── content.ts     todos os textos, datas, trabalhos e projetos
    ├── state.ts       idioma e ferramenta selecionada
    ├── app.ts         estrutura da página, formação e contato
    ├── opening.ts     abertura
    ├── work.ts        experiência e filtro por ferramenta
    ├── projects.ts    projetos
    ├── tool-list.ts   lista de ferramentas de cada item
    └── app.spec.ts    testes
```

## Como atualizar o conteúdo

Quase tudo se resolve em [`src/app/content.ts`](src/app/content.ts):

- **Novo trabalho:** acrescente um item em `JOBS`. Sem o campo `end`, ele aparece como atual.
- **Novo projeto:** acrescente um item em `PROJECTS`.
- **Nova ferramenta no filtro:** inclua o nome em `TOOLS` e no campo `tools` de pelo menos um trabalho ou projeto. Um teste avisa se ela não for usada em lugar nenhum.

As cores ficam na primeira linha de [`src/styles.css`](src/styles.css).

## Publicação

O código-fonte fica na branch `main`, e o site compilado, na `gh-pages`. Um merge na `main` não altera o site no ar: para publicar, rode `npm run deploy`. A `gh-pages` é gerada pelo comando e não deve ser editada à mão.

## Contato

[leogmarotta@gmail.com](mailto:leogmarotta@gmail.com) · [LinkedIn](https://linkedin.com/in/leonardo-marotta) · [GitHub](https://github.com/LeoMarotta)
