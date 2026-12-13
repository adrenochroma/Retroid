// Para adicionar um jogo: inclua um objeto nesta lista e implemente seu tipo em engine.js.
export const games = [
 {id:"snake",name:"Snake",subtitle:"A cobrinha clássica",category:"arcade",type:"snake",icon:"🐍",controls:"SETAS / WASD · DESVIE DAS PAREDES",description:"Coma os pontos, cresça e não encoste em si mesmo."},
 {id:"pairs",name:"Pairs II",subtitle:"Encontre os pares",category:"puzzle",type:"memory",icon:"🃏",controls:"CLIQUE / TOQUE NAS CARTAS",description:"Memorize as posições e encontre todos os pares."},
 {id:"2048",name:"2048",subtitle:"Una os números",category:"puzzle",type:"2048",icon:"🔢",controls:"SETAS / WASD · DESLIZE AS PEÇAS",description:"Combine números iguais até alcançar 2048."},
 {id:"brick",name:"Brick Breaker",subtitle:"Quebre os blocos",category:"arcade",type:"breakout",icon:"🧱",controls:"← → / A D · ESPAÇO PARA LANÇAR",description:"Rebata a bola e destrua todos os blocos."},
 {id:"mines",name:"Campo Minado",subtitle:"Cuidado com as minas",category:"puzzle",type:"mines",icon:"💣",controls:"CLIQUE: REVELAR · BOTÃO DIREITO: MARCAR",description:"Descubra as casas seguras sem explodir uma mina."},
 {id:"sokoban",name:"Sokoban",subtitle:"Empurre as caixas",category:"puzzle",type:"sokoban",icon:"📦",controls:"SETAS / WASD · R PARA REINICIAR FASE",description:"Leve todas as caixas até os locais marcados."},
 {id:"bantumi",name:"Bantumi",subtitle:"O desafio das sementes",category:"strategy",type:"mancala",icon:"🫘",controls:"CLIQUE EM UMA DAS SUAS CASAS",description:"Distribua as sementes e tente terminar com mais."},
 {id:"stack",name:"Stack Attack",subtitle:"Empilhe e sobreviva",category:"arcade",type:"stack",icon:"📚",controls:"← → · ESPAÇO PARA EMPILHAR",description:"Organize os blocos e evite que a pilha alcance o topo."},
 {id:"wappo",name:"Wappo",subtitle:"Encontre a saída",category:"puzzle",type:"maze",icon:"🧩",controls:"SETAS / WASD · ALCANCE A SAÍDA",description:"Atravesse o labirinto e encontre o caminho livre."},
 {id:"bubble",name:"Bubble Smile",subtitle:"Estoure as bolhas",category:"arcade",type:"bubble",icon:"🫧",controls:"MOUSE / TOQUE · CLIQUE PARA LANÇAR",description:"Acerte grupos de bolhas da mesma cor."},
 {id:"tetris",name:"Tetris",subtitle:"Encaixe as peças",category:"puzzle",type:"tetris",icon:"🟪",controls:"← → · ↓ ACELERA · ↑ GIRA",description:"Complete linhas para pontuar e evitar o topo."},
 {id:"arkanoid",name:"Arkanoid",subtitle:"Rebata a esfera",category:"arcade",type:"breakout2",icon:"🎮",controls:"← → / A D · ESPAÇO PARA LANÇAR",description:"Uma variação arcade de quebra-blocos com mais resistência."},
 {id:"battleship",name:"Batalha Naval",subtitle:"Encontre a frota",category:"strategy",type:"battleship",icon:"🚢",controls:"CLIQUE NAS CASAS DO TABULEIRO",description:"Localize os navios escondidos no tabuleiro."},
 {id:"space",name:"Space Impact",subtitle:"Defenda a galáxia",category:"arcade",type:"shooter",icon:"🚀",controls:"SETAS / WASD · ESPAÇO PARA ATIRAR",description:"Desvie dos inimigos e sobreviva à chuva de ameaças."},
 {id:"rapid",name:"Rapid Roll",subtitle:"Queda sem fim",category:"arcade",type:"rapid",icon:"🟠",controls:"← → / A D · NÃO CAIA",description:"Desça pelas plataformas e mantenha o ritmo."},
 {id:"bounce",name:"Bounce",subtitle:"A bolinha aventureira",category:"arcade",type:"bounce",icon:"🔴",controls:"← → / A D · ESPAÇO PARA PULAR",description:"Salte entre plataformas e alcance a bandeira."},
 {id:"treasure",name:"Treasure Towers",subtitle:"Explore a torre",category:"adventure",type:"treasure",icon:"🗝️",controls:"SETAS / WASD · PEGUE A CHAVE E SAIA",description:"Explore salas, pegue o tesouro e encontre a saída."},
 {id:"tennis",name:"Tennis Multiplay",subtitle:"Partida rápida",category:"arcade",type:"tennis",icon:"🎾",controls:"JOGADOR: W / S · CPU JOGA SOZINHA",description:"Dispute uma partida de tênis contra o computador."}
];