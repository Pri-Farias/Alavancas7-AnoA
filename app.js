// ========== PERGUNTAS DO QUIZ ==========
const questions = [
  { q: "Em uma alavanca interfixa, se o braço de força for menor que o braço de resistência, o que acontece com o esforço?", a: ["Diminui", "Aumenta", "Não muda", "Inverte"], correct: 1 },
  { q: "Qual a relação mecânica que define uma alavanca inter-resistente?", a: ["Apoio no meio", "Esforço no meio", "Carga no meio", "Eixo no meio"], correct: 2 },
  { q: "Por que a alavanca interpotente é considerada 'desvantajosa' para força?", a: ["Braço de força é maior", "Braço de resistência é menor", "Braço de força é menor que o de resistência", "Não possui fulcro"], correct: 2 },
  { q: "No sistema interfixo, o ponto de apoio (fulcro) está sempre situado:", a: ["Nas extremidades", "Entre a força e a resistência", "Após a resistência", "Antes da força"], correct: 1 },
  { q: "Qual é o efeito da variação da distância do fulcro em uma gangorra?", a: ["Altera a velocidade apenas", "Altera a necessidade de força", "Não altera nada", "Inverte a gravidade"], correct: 1 },
  { q: "Qual a principal característica biológica das alavancas interpotentes no corpo humano?", a: ["Força bruta", "Velocidade e amplitude de movimento", "Aumento de massa", "Menor gasto"], correct: 1 },
  { q: "Se a carga está entre o fulcro e a força potente, temos uma alavanca:", a: ["Interfixa", "Interpotente", "Interresistente", "Simples"], correct: 1 },
  { q: "O que caracteriza uma máquina simples?", a: ["Usa motor", "Modifica força ou direção", "Usa bateria", "Reduz atrito"], correct: 1 },
  { q: "Na alavanca interpotente, o braço de força é sempre:", a: ["Maior que o de resistência", "Menor que o de resistência", "Igual", "Nulo"], correct: 1 },
  { q: "Qual sistema exige mais força se o objeto estiver longe do fulcro?", a: ["Interfixo", "Interresistente", "Interpotente", "Todos"], correct: 1 },
  { q: "Um alicate de pressão ao arrancar pregos exemplifica qual alavanca?", a: ["Interfixa", "Interresistente", "Interpotente", "Binário"], correct: 0 },
  { q: "O princípio físico que rege as alavancas é o do:", a: ["Equilíbrio de momentos (torque)", "Conservação de massa", "Aceleração", "Magnetismo"], correct: 0 },
  { q: "Diferente da interresistente, a interpotente não possui:", a: ["Fulcro", "Vantagem mecânica de força", "Braço de força", "Força"], correct: 1 },
  { q: "Elevar o corpo na ponta dos pés é uma alavanca do tipo:", a: ["Interfixa", "Interresistente", "Interpotente", "Nenhuma"], correct: 1 },
  { q: "Em uma alavanca interfixa, se os braços forem iguais, a vantagem mecânica é:", a: ["1 (Nula)", "Maior que 1", "Menor que 1", "Zero"], correct: 0 },
  { q: "O que acontece se aumentarmos o braço de força?", a: ["Mais força necessária", "Menos força necessária", "Mais atrito", "Menos velocidade"], correct: 1 },
  { q: "Qual é o elemento que fica no meio na gangorra?", a: ["Força", "Carga", "Fulcro", "Nenhum"], correct: 2 },
  { q: "O antebraço é um exemplo de alavanca:", a: ["Interpotente", "Interfixa", "Interresistente", "Roldana"], correct: 0 },
  { q: "Qual a função do braço de força?", a: ["Aumentar distância", "Aplicar torque", "Diminuir atrito", "Nada"], correct: 1 },
  { q: "Alavancas de 3ª classe são também chamadas de:", a: ["Interpotentes", "Interfixas", "Interresistentes", "Complexas"], correct: 0 },
  { q: "Para ter vantagem mecânica, o braço de força deve ser:", a: ["Menor", "Maior", "Igual", "Zero"], correct: 1 },
  { q: "O que define o momento de força?", a: ["Força x Distância", "Força + Distância", "Força / Distância", "Distância ao quadrado"], correct: 0 },
  { q: "Qual ferramenta é interfixa?", a: ["Tesoura", "Quebra-nozes", "Pinça", "Carrinho"], correct: 0 },
  { q: "A resistência na alavanca interresistente é representada por:", a: ["O objeto a ser movido", "O fulcro", "A força muscular", "O cabo"], correct: 0 },
  { q: "Alavancas ajudam a realizar trabalho:", a: ["Mais pesado", "Com menos esforço", "Mais rápido", "Todas as anteriores"], correct: 3 },
  { q: "Uma alavanca sem braço de força teria vantagem?", a: ["Sim", "Não", "Talvez", "Depende"], correct: 1 },
  { q: "Onde o fulcro atua na tesoura?", a: ["No parafuso central", "No cabo", "Nas lâminas", "Não tem"], correct: 0 },
  { q: "O braço de resistência é a distância entre:", a: ["Fulcro e Carga", "Fulcro e Força", "Força e Carga", "Força e Força"], correct: 0 },
  { q: "Máquinas simples poupam:", a: ["Trabalho", "Esforço", "Tempo", "Energia"], correct: 1 },
  { q: "Para o equilíbrio, o torque à esquerda deve ser:", a: ["Igual ao da direita", "Maior", "Menor", "Diferente"], correct: 0 }
];

// ========== VARIÁVEIS GLOBAIS ==========
const db = firebase.firestore();
const URL_BASE = "https://pri-farias.github.io/Alavancas7-AnoA/";
const TEMPO_PERGUNTA = 20; // segundos

let roomId = null;
let playerId = null;
let playerName = null;
let isHost = false;
let roomRef = null;
let playersRef = null;
let roomListener = null;
let playersListener = null;

let activeQuestionIndex = 0;
let currentScore = 0;
let questionTimerId = null;
let questionStartTimestamp = null;
let gameStatus = "waiting"; // waiting, active, finished

// ========== INICIALIZAÇÃO ==========
document.addEventListener("DOMContentLoaded", init);

function init() {
  // Verificar se vem de uma URL com código de sala
  const params = new URLSearchParams(window.location.search);
  const roomParam = params.get("room");
  
  if (roomParam) {
    document.getElementById("join-room-code").value = roomParam.toUpperCase();
  }

  // Event listeners
  document.getElementById("create-room-btn").addEventListener("click", createRoom);
  document.getElementById("open-lobby-btn").addEventListener("click", openLobby);
  document.getElementById("join-room-btn").addEventListener("click", joinRoom);
  document.getElementById("start-game-btn").addEventListener("click", startGame);
  document.getElementById("start-quiz-btn").addEventListener("click", startQuiz);
  document.getElementById("play-again-btn").addEventListener("click", () => window.location.reload());
  document.getElementById("see-ranking-btn").addEventListener("click", showRanking);
  document.getElementById("ranking-back-btn").addEventListener("click", () => showScreen("lobby"));
  document.getElementById("view-ranking-btn").addEventListener("click", showRanking);
  document.getElementById("test-firebase-btn").addEventListener("click", testFirebase);
  document.getElementById("copy-code-btn").addEventListener("click", copyRoomUrl);
  document.getElementById("network-host-btn").addEventListener("click", updateQRCode);

  // Gerar QR code da página inicial
  generateInitialQRCode();
}

// ========== TELAS ==========
function showScreen(name) {
  document.querySelectorAll(".screen").forEach(el => el.classList.remove("active"));
  const screen = document.getElementById("screen-" + name);
  if (screen) screen.classList.add("active");
}

// ========== CRIAR SALA (HOST) ==========
function createRoom() {
  // Gerar código da sala
  roomId = generateRoomCode();
  playerId = generatePlayerId();
  playerName = "Anfitrião";
  isHost = true;
  
  // Referências Firestore
  roomRef = db.collection("rooms").doc(roomId);
  playersRef = roomRef.collection("players");

  // Criar sala
  roomRef.set({
    status: "locked",
    hostId: playerId,
    createdAt: new Date(),
    gameStatus: "waiting"
  }).then(() => {
    // Registrar anfitrião
    playersRef.doc(playerId).set({
      name: playerName,
      score: 0,
      joinedAt: new Date(),
      isAnswered: false
    }).then(() => {
      updateRoomUI();
      subscribeToRoom();
      subscribePlayers();
      showScreen("home");
    });
  });
}

// ========== ENTRAR EM SALA (JOGADOR) ==========
function joinRoom() {
  roomId = document.getElementById("join-room-code").value.toUpperCase();
  playerName = document.getElementById("join-player-name").value.trim();

  if (!roomId || !playerName) {
    alert("Preencha o código da sala e seu nome!");
    return;
  }

  playerId = generatePlayerId();
  roomRef = db.collection("rooms").doc(roomId);
  playersRef = roomRef.collection("players");

  // Verificar se sala existe
  roomRef.get().then(doc => {
    if (!doc.exists) {
      alert("Sala não encontrada!");
      return;
    }

    // Registrar jogador
    playersRef.doc(playerId).set({
      name: playerName,
      score: 0,
      joinedAt: new Date(),
      isAnswered: false
    }).then(() => {
      isHost = false;
      subscribeToRoom();
      subscribePlayers();
      showScreen("lobby");
    });
  });
}

// ========== LIBERAR LOBBY ==========
function openLobby() {
  if (!isHost) {
    alert("Apenas o anfitrião pode liberar o lobby!");
    return;
  }

  roomRef.update({ status: "waiting" }).then(() => {
    updateLobbyUI();
  });
}

// ========== INICIAR JOGO ==========
function startGame() {
  if (!isHost) {
    alert("Apenas o anfitrião pode iniciar o jogo!");
    return;
  }

  roomRef.update({ gameStatus: "active" }).then(() => {
    startQuiz();
  });
}

// ========== INICIAR QUIZ (JOGADOR) ==========
function startQuiz() {
  if (gameStatus === "active") {
    activeQuestionIndex = 0;
    currentScore = 0;
    showScreen("quiz");
    renderQuestion();
  }
}

// ========== RENDERIZAR PERGUNTA ==========
function renderQuestion() {
  if (activeQuestionIndex >= questions.length) {
    finishQuiz();
    return;
  }

  clearInterval(questionTimerId);
  const question = questions[activeQuestionIndex];

  // Atualizar UI
  document.getElementById("question-number").textContent = activeQuestionIndex + 1;
  document.getElementById("total-questions").textContent = questions.length;
  document.getElementById("question-text").textContent = question.q;
  document.getElementById("question-timer").textContent = TEMPO_PERGUNTA;
  document.getElementById("current-score").textContent = currentScore;

  // Renderizar opções
  const ansContainer = document.getElementById("answers");
  ansContainer.innerHTML = "";
  
  question.a.forEach((text, index) => {
    const btn = document.createElement("button");
    btn.className = "answer-button";
    btn.textContent = text;
    btn.onclick = () => selectAnswer(index);
    ansContainer.appendChild(btn);
  });

  // Iniciar timer
  questionStartTimestamp = Date.now();
  questionTimerId = setInterval(updateTimer, 250);
}

// ========== ATUALIZAR TIMER ==========
function updateTimer() {
  const elapsed = Math.floor((Date.now() - questionStartTimestamp) / 1000);
  const remaining = Math.max(0, TEMPO_PERGUNTA - elapsed);
  
  document.getElementById("question-timer").textContent = remaining;

  if (remaining <= 0) {
    clearInterval(questionTimerId);
    handleAnswer(null);
  }
}

// ========== SELECIONAR RESPOSTA ==========
function selectAnswer(index) {
  clearInterval(questionTimerId);
  handleAnswer(index);
}

// ========== PROCESSAR RESPOSTA ==========
function handleAnswer(answerIndex) {
  const question = questions[activeQuestionIndex];
  const elapsed = Math.floor((Date.now() - questionStartTimestamp) / 1000);
  const isCorrect = answerIndex === question.correct;

  // Calcular pontos baseado no tempo
  let points = 0;
  if (isCorrect) {
    if (elapsed <= 8) points = 900;
    else if (elapsed <= 14) points = 600;
    else if (elapsed <= 18) points = 400;
    else points = 200;
  }

  currentScore += points;

  // Mostrar resposta correta
  const buttons = document.querySelectorAll(".answer-button");
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === question.correct) btn.classList.add("correct");
    if (i === answerIndex && !isCorrect) btn.classList.add("wrong");
  });

  // Passar para próxima pergunta
  setTimeout(() => {
    activeQuestionIndex++;
    renderQuestion();
  }, 1500);
}

// ========== FINALIZAR QUIZ ==========
function finishQuiz() {
  clearInterval(questionTimerId);
  
  // Atualizar pontuação do jogador no Firestore
  playersRef.doc(playerId).update({
    score: currentScore,
    finishedAt: new Date()
  }).then(() => {
    document.getElementById("final-score").textContent = currentScore;
    showScreen("result");
  });
}

// ========== VER RANKING ==========
function showRanking() {
  const rankingList = document.getElementById("ranking-list");
  rankingList.innerHTML = "";

  playersRef.orderBy("score", "desc").get().then(snapshot => {
    let position = 1;
    snapshot.forEach(doc => {
      const player = doc.data();
      const div = document.createElement("div");
      div.className = "rank-item";
      div.innerHTML = `<span>#${position} ${player.name}</span><span>${player.score} pts</span>`;
      rankingList.appendChild(div);
      position++;
    });
    showScreen("ranking");
  });
}

// ========== SINCRONIZAÇÃO FIREBASE ==========
function subscribeToRoom() {
  if (roomListener) roomListener();
  
  roomListener = roomRef.onSnapshot(snap => {
    const data = snap.data();
    if (data) {
      gameStatus = data.gameStatus || "waiting";
      
      if (gameStatus === "active" && !isHost) {
        // Jogador recebe sinal para começar
        startQuiz();
      }
      
      updateLobbyUI();
    }
  });
}

function subscribePlayers() {
  if (playersListener) playersListener();
  
  playersListener = playersRef.orderBy("joinedAt").onSnapshot(snapshot => {
    const playerList = document.getElementById("lobby-players");
    playerList.innerHTML = "";

    snapshot.forEach(doc => {
      const player = doc.data();
      const div = document.createElement("div");
      div.className = "player-item";
      div.innerHTML = `<span>${player.name}</span><span>${player.score} pts</span>`;
      playerList.appendChild(div);
    });
  });
}

// ========== ATUALIZAR UI ==========
function updateRoomUI() {
  document.getElementById("room-code").textContent = roomId;
  document.getElementById("room-details").classList.remove("hidden");
  document.getElementById("open-lobby-btn").classList.remove("hidden");
  
  // Gerar QR Code
  const qrDiv = document.getElementById("qrcode");
  qrDiv.innerHTML = "";
  new QRCode(qrDiv, {
    text: `${URL_BASE}?room=${roomId}`,
    width: 128,
    height: 128,
    colorDark: "#000000",
    colorLight: "#ffffff"
  });

  // Atualizar links
  document.getElementById("qrcode-url").innerHTML = `Link do jogo: <span style="word-break: break-all;">${URL_BASE}?room=${roomId}</span>`;
  document.getElementById("qrcode-note").textContent = "Escaneie o QR code com outro aparelho para abrir este jogo.";
}

function updateLobbyUI() {
  document.getElementById("lobby-room-code").textContent = roomId;
  document.getElementById("lobby-player-name").textContent = playerName;
  
  if (isHost) {
    document.getElementById("lobby-status").textContent = "Você é o anfitrião";
    document.getElementById("start-game-btn").classList.remove("hidden");
  } else {
    document.getElementById("lobby-status").textContent = "Aguardando início...";
    document.getElementById("start-game-btn").classList.add("hidden");
  }

  document.getElementById("start-quiz-btn").classList.add("hidden");
  document.getElementById("view-ranking-btn").classList.remove("hidden");
}

// ========== FUNÇÕES UTILITÁRIAS ==========
function generateRoomCode() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return Array.from({ length: 6 }, () => letters[Math.floor(Math.random() * letters.length)]).join("");
}

function generatePlayerId() {
  return `player_${Date.now()}_${Math.random().toString(36).substring(7)}`;
}

function generateInitialQRCode() {
  const qrDiv = document.getElementById("qrcode");
  if (qrDiv && qrDiv.children.length === 0) {
    new QRCode(qrDiv, {
      text: URL_BASE,
      width: 128,
      height: 128,
      colorDark: "#000000",
      colorLight: "#ffffff"
    });
  }
}

function updateQRCode() {
  const host = document.getElementById("network-host-input").value.trim();
  if (!host) {
    alert("Digite o IP ou domínio!");
    return;
  }

  const url = `${window.location.protocol}//${host}${window.location.pathname}?room=${roomId}`;
  const qrDiv = document.getElementById("qrcode");
  qrDiv.innerHTML = "";
  new QRCode(qrDiv, {
    text: url,
    width: 128,
    height: 128
  });

  document.getElementById("qrcode-url").innerHTML = `Link atualizado: <span style="word-break: break-all;">${url}</span>`;
}

function copyRoomUrl() {
  const url = `${URL_BASE}?room=${roomId}`;
  navigator.clipboard.writeText(url).then(() => {
    const btn = document.getElementById("copy-code-btn");
    btn.textContent = "✅ Copiado!";
    setTimeout(() => { btn.textContent = "Copiar URL da Sala"; }, 2000);
  });
}

function testFirebase() {
  const statusEl = document.getElementById("firebase-status");
  statusEl.textContent = "⏳ Testando conexão...";

  const testRef = db.collection("__test__").doc("connection");
  testRef.set({ timestamp: new Date() }).then(() => {
    testRef.delete();
    statusEl.textContent = "✅ Firebase conectado!";
  }).catch(err => {
    statusEl.textContent = "❌ Erro: " + err.message;
  });
}