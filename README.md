# Retro Arcade Launcher

Launcher retrô feito com HTML, CSS e JavaScript puro. Os 18 jogos são executados dentro do próprio aplicativo, sem dependências de bibliotecas ou servidor.

## Como executar

1. Extraia `retro-arcade-launcher.zip`.
2. Abra a pasta no VS Code.
3. Execute `index.html` com a extensão **Live Server** (recomendado), ou abra diretamente no navegador.
4. Para jogar, selecione um cartão e pressione **Iniciar jogo**.

> O projeto não precisa de instalação de pacotes. A fonte externa é apenas estética; sem internet, o navegador usa fontes alternativas.

## Estrutura

```text
retro-arcade-launcher/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    ├── app.js       # interface, filtros, modal e recordes
    ├── catalog.js   # catálogo: metadados e ordem dos jogos
    └── engine.js    # lógica e renderização dos minijogos
```

## Jogos incluídos

Snake, Pairs II, 2048, Brick Breaker, Campo Minado, Sokoban, Bantumi, Stack Attack, Wappo, Bubble Smile, Tetris, Arkanoid, Batalha Naval, Space Impact, Rapid Roll, Bounce, Treasure Towers e Tennis Multiplay.

## Como adicionar um jogo

1. Abra `js/catalog.js`.
2. Adicione um objeto à lista `games`, usando um `id` único, `name`, `subtitle`, `category`, `type`, `icon`, `controls` e `description`.
3. Abra `js/engine.js` e adicione o estado inicial do jogo dentro de `init(type)`.
4. Implemente os controles em `input(e)` e/ou `click(e)`.
5. Implemente a atualização da lógica em `update(s, dt)`.
6. Implemente o desenho em `draw(s)`.
7. Se necessário, adicione funções auxiliares específicas do jogo.

O catálogo e a engine ficam separados intencionalmente: a interface lê os metadados do catálogo e não precisa ser alterada quando um jogo novo é adicionado.

## Como atualizar a coleção

- Alterar nome, ícone, descrição, categoria ou controles: `js/catalog.js`.
- Alterar aparência, cores e layout: `css/style.css`.
- Alterar mecânicas e desenho: `js/engine.js`.
- Alterar filtros, pesquisa, abertura e fechamento: `js/app.js`.

## Persistência

Os recordes são armazenados no `localStorage` do navegador, por identificador de jogo. Limpar os dados do navegador apaga esses recordes.

## Controles

Os controles aparecem na janela de cada jogo. Em geral, use setas ou WASD. Jogos de tabuleiro usam clique/toque. A barra de controles na parte inferior oferece setas e botão de ação para telas sensíveis ao toque.

## Estado desta versão

Esta é uma primeira versão funcional e expansível. Os jogos têm implementações compactas inspiradas em suas mecânicas clássicas; não são ports oficiais nem reproduções exatas dos títulos históricos. Algumas mecânicas podem ser refinadas em versões futuras, especialmente níveis, inteligência artificial e efeitos sonoros.
