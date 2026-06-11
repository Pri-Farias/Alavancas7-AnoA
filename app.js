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

const screens = {
  home: document.getElementById("screen-home"),
  lobby: document.getElementById("screen-lobby"),
  quiz: document.getElementById("screen-quiz"),
  result: document.getElementById("screen-result"),
  ranking: document.getElementById("screen-ranking")
};

const createRoomButton = document.getElementById("create-room-btn");
const openLobbyButton = document.getElementById("open-lobby-btn");
const joinRoomButton = document.getElementById("join-room-btn");
const startGameButton = document.getElementById("start-game-btn");
const startQuizButton = document.getElementById("start-quiz-btn");
const viewRankingButton = document.getElementById("view-ranking-btn");
const playAgainButton = document.getElementById("play-again-btn");
const seeRankingButton = document.getElementById("see-ranking-btn");
const rankingBackButton = document.getElementById("ranking-back-btn");
const roomDetails = document.getElementById("room-details");
const roomCodeLabel = document.getElementById("room-code");
const joinRoomCodeInput = document.getElementById("join-room-code");
const joinPlayerNameInput = document.getElementById("join-player-name");
const lobbyMessage = document.getElementById("lobby-message");
const lobbyRoomCode = document.getElementById("lobby-room-code");
const lobbyPlayerName = document.getElementById("lobby-player-name");
const lobbyStatus = document.getElementById("lobby-status");
const lobbyPlayers = document.getElementById("lobby-players");
const questionNumber = document.getElementById("question-number");
const totalQuestions = document.getElementById("total-questions");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers");
const questionTimer = document.getElementById("question-timer");
const currentScoreLabel = document.getElementById("current-score");
const finalScoreLabel = document.getElementById("final-score");
const rankingList = document.getElementById("ranking-list");

let qrCode = null;
let roomId = null;
let playerId = null;
let playerName = null;
let isHost = false;
let questionTimerId = null;
let questionStartTimestamp = null;
let activeQuestionIndex = 0;
let currentScore = 0;
let roomRef = null;
let playersRef = null;
let roomListener = null;
let playersListener = null;

const db = firebase.firestore();

function showError(message) {
  const errorBox = document.getElementById('error-message');
  if (errorBox) {
    errorBox.textContent = message;
    errorBox.classList.remove('hidden');
  }
}

function clearError() {
  const errorBox = document.getElementById('error-message');
  if (errorBox) {
    errorBox.classList.add('hidden');
    errorBox.textContent = '';
  }
}

function showScreen(key) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[key].classList.add("active");
}

function generateRoomCode() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return Array.from({ length: 6 }, () => letters[Math.floor(Math.random() * letters.length)]).join("");
}

function generatePlayerId() {
  return `player_${Math.random().toString(36).substring(2, 10)}_${Date.now()}`;
}

function isValidIp(value) {
  return /^\d{1,3}(?:\.\d{1,3}){3}(?::\d{1,5})?$/.test(value);
}

function buildRoomUrl(host, port, code) {
  const [hostPart, hostPort] = host.split(":");
  const finalPort = hostPort || (port ? port.substring(1) : "");
  const portPart = finalPort ? `:${finalPort}` : "";
  return `${window.location.protocol}//${hostPart}${portPart}${window.location.pathname}?room=${code}`;
}

function getLocalIP(timeoutMs = 1500) {
  return new Promise((resolve) => {
    const ips = new Set();
    const pc = new RTCPeerConnection({ iceServers: [] });
    try {
      pc.createDataChannel('');
    } catch (e) {}
    pc.onicecandidate = (e) => {
      if (!e || !e.candidate) return;
      const parts = e.candidate.candidate.split(' ');
      const addr = parts[4];
      const type = parts[7];
      if (addr && type === 'host' && isValidIp(addr)) {
        ips.add(addr);
      }
    };
    pc.createOffer().then((offer) => pc.setLocalDescription(offer)).catch(() => {});

    setTimeout(() => {
      pc.close();
      for (const ip of ips) {
        if (/^(10|192|172)\./.test(ip)) return resolve(ip);
      }
      const anyIp = ips.values().next().value;
      resolve(anyIp || null);
    }, timeoutMs);
  });
}

function renderQrCode(code) {
  const qrContainer = document.getElementById("qrcode");
  qrContainer.innerHTML = "";
  const roomUrlEl = document.getElementById("room-url");
  const qrcodeUrl = document.getElementById("qrcode-url");
  const qrcodeNote = document.getElementById("qrcode-note");
  const qrWarning = document.getElementById("qr-warning");
  const host = window.location.hostname;
  const port = window.location.port ? `:${window.location.port}` : '';
  const networkHostSection = document.getElementById("network-host-section");
  const networkHostInput = document.getElementById("network-host-input");
  const networkHostBtn = document.getElementById("network-host-btn");

  function generateQR(url) {
    qrContainer.innerHTML = "";
    qrCode = new QRCode(qrContainer, {
      text: url,
      width: 128,
      height: 128,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });
    if (roomUrlEl) roomUrlEl.textContent = url;
    if (qrcodeUrl) qrcodeUrl.innerHTML = `Link do jogo: <span style="word-break: break-all;">${url}</span>`;
    if (qrcodeNote) qrcodeNote.innerText = 'Escaneie o QR code com outro aparelho para abrir este jogo.';
  }

  function showWarning(message) {
    if (qrWarning) qrWarning.innerHTML = message;
  }

  function updateManualHostSection(visible) {
    if (networkHostSection) {
      networkHostSection.classList.toggle("hidden", !visible);
    }
  }

  function setupManualHostButton() {
    if (!networkHostBtn || !networkHostInput) return;
    networkHostBtn.onclick = () => {
      const manualHost = networkHostInput.value.trim();
      if (!isValidIp(manualHost)) return alert("Digite um IP válido, por exemplo 192.168.0.100 ou 192.168.0.100:5500.");
      const manualUrl = buildRoomUrl(manualHost, port, code);
      generateQR(manualUrl);
      showWarning(`✅ QR atualizado com o IP manual: <code>${manualUrl}</code><br>Escaneie com o celular na mesma rede para abrir o jogo.`);
    };
  }

  updateManualHostSection(false);
  setupManualHostButton();

  if (host === '127.0.0.1' || host === 'localhost') {
    showWarning('⏳ Detectando IP local para gerar QR acessível na rede...');
    getLocalIP(2000).then((localIp) => {
      if (localIp && isValidIp(localIp)) {
        const ipUrl = buildRoomUrl(localIp, port, code);
        generateQR(ipUrl);
        showWarning(`✅ QR gerado com IP local: <code>${ipUrl}</code><br>Se o celular estiver na mesma rede, abra este endereço.`);
      } else {
        const fallbackUrl = buildRoomUrl(host, port, code);
        generateQR(fallbackUrl);
        showWarning(`⚠️ Não foi possível detectar automaticamente um IP de rede. Insira o IP do computador abaixo e clique em usar.`);
        updateManualHostSection(true);
      }
    }).catch(() => {
      const fallbackUrl = buildRoomUrl(host, port, code);
      generateQR(fallbackUrl);
      showWarning(`⚠️ Erro ao detectar IP local. Insira o IP do computador abaixo e clique em usar.`);
      updateManualHostSection(true);
    });
  } else {
    const roomUrl = buildRoomUrl(host, port, code);
    generateQR(roomUrl);
    if (qrWarning) showWarning('✅ QR gerado com sucesso. Outros jogadores podem escanear este QR para abrir o jogo com a sala já selecionada.');
  }

  const copyBtn = document.getElementById("copy-code-btn");
  if (copyBtn) {
    copyBtn.onclick = () => {
      const url = roomUrlEl ? roomUrlEl.textContent : '';
      navigator.clipboard?.writeText(url).then(
        () => { copyBtn.textContent = "✅ URL copiada!"; setTimeout(() => { copyBtn.textContent = "Copiar URL da Sala"; }, 2000); },
        () => alert("Falha ao copiar URL")
      );
    };
  }
}

function resetCurrentPlayer() {
  playerId = localStorage.getItem("playerId") || null;
  playerName = localStorage.getItem("playerName") || "";
}

function createRoom() {
  clearError();
  try {
    firebase.app();
  } catch (e) {
    showError('Firebase não inicializado. Verifique `firebase-config.js` com as credenciais corretas. Recarregue a página após atualizar.');
    console.error('Firebase init error', e);
    return;
  }
  if (!db) {
    showError('Firestore não está disponível. Certifique-se de que está habilitado no console Firebase.');
    return;
  }

  roomId = generateRoomCode();
  playerId = generatePlayerId();
  playerName = "Anfitrião";
  isHost = true;
  localStorage.setItem("playerId", playerId);
  localStorage.setItem("playerName", playerName);
  localStorage.setItem("roomId", roomId);

  roomRef = db.collection("rooms").doc(roomId);
  playersRef = roomRef.collection("players");

  roomRef.set({
    hostId: playerId,
    status: "locked",
    createdAt: Date.now(),
    roomCode: roomId
  })
    .then(() => {
      clearError();
      renderQrCode(roomId);
      roomCodeLabel.textContent = roomId;
      roomDetails.classList.remove("hidden");
      joinRoomCodeInput.value = roomId;
      showScreen("home");
      // Registra o anfitrião sem mudar de tela ainda
      playersRef = roomRef.collection("players");
      playersRef.doc(playerId).set({
        name: playerName,
        score: 0,
        joinedAt: Date.now(),
        finished: false
      }).catch((error) => console.warn("Erro ao registrar anfitrião", error));
    })
    .catch((error) => {
      console.error('Erro ao criar sala', error);
      const errorMsg = error?.code === 'permission-denied'
        ? 'Permissão negada (permission-denied). Ajuste as regras do Firestore: match /{document=**} { allow read, write: if true; }'
        : "Erro ao criar sala: " + (error && error.message ? error.message : error);
      showError(errorMsg);
    });
}

function testFirebaseConnection() {
  clearError();
  const statusEl = document.getElementById('firebase-status');
  try {
    firebase.app();
  } catch (e) {
    showError('Firebase não inicializado. Verifique `firebase-config.js` com as credenciais corretas.');
    if (statusEl) statusEl.textContent = '❌ Firebase não está pronto';
    return;
  }
  if (!db) {
    showError('Firestore não está disponível. Certifique-se de que o Firestore Database está habilitado no console Firebase.');
    if (statusEl) statusEl.textContent = '❌ Firestore indisponível';
    return;
  }

  if (statusEl) statusEl.textContent = '⏳ Testando conexão com Firestore...';
  const pingRef = db.collection('__ping__').doc('test_connection');
  pingRef.set({ ts: Date.now() }).then(() => {
    pingRef.delete().catch(() => {});
    clearError();
    if (statusEl) statusEl.textContent = '✅ Firestore conectado e pronto';
  }).catch((err) => {
    console.error('Ping Firestore falhou', err);
    const errorMsg = err && err.code === 'permission-denied'
      ? 'Acesso negado (permission-denied). Verifique as regras do Firestore no console Firebase. Temporariamente permita escrita: match /{document=**} { allow read, write: if true; }'
      : 'Falha ao conectar no Firestore: ' + (err && err.message ? err.message : err);
    showError(errorMsg);
    if (statusEl) statusEl.textContent = '❌ Firestore erro: ' + (err?.code || 'desconhecido');
  });
}

function joinRoom(code, name, fromHost = false) {
  roomId = code.toUpperCase().trim();
  playerName = name.trim() || `Jogador`;
  playerId = localStorage.getItem("playerId") || generatePlayerId();
  localStorage.setItem("playerId", playerId);
  localStorage.setItem("playerName", playerName);
  localStorage.setItem("roomId", roomId);

  roomRef = db.collection("rooms").doc(roomId);
  playersRef = roomRef.collection("players");

  roomRef.get().then((doc) => {
    if (!doc.exists) {
      return alert("Sala não encontrada. Verifique o código.");
    }

    const data = doc.data();
    isHost = data.hostId === playerId;

    playersRef.doc(playerId).set({
      name: playerName,
      score: 0,
      joinedAt: Date.now(),
      finished: false
    }).then(() => {
      subscribeRoom();
      subscribePlayers();
      updateLobbyScreen();
      showScreen("lobby");
      if (fromHost) {
        roomCodeLabel.textContent = roomId;
      }
    });
  }).catch((error) => alert("Erro ao entrar na sala: " + error.message));
}

function subscribeRoom() {
  if (roomListener) {
    roomListener();
  }
  roomListener = roomRef.onSnapshot((snapshot) => {
    const data = snapshot.data();
    if (!data) return;
    lobbyRoomCode.textContent = roomId;
    lobbyPlayerName.textContent = playerName;
    lobbyStatus.textContent = data.status === "locked" ? "Sala fechada" : data.status === "waiting" ? "Aguardando jogadores" : "Quiz liberado";
    if (data.status === "started") {
      lobbyMessage.textContent = "O quiz foi liberado. Clique em iniciar meu quiz.";
      startQuizButton.classList.remove("hidden");
      viewRankingButton.classList.remove("hidden");
    } else if (data.status === "waiting") {
      lobbyMessage.textContent = isHost ? "Click em começar quiz quando estiver pronto." : "Aguardando o anfitrião liberar o quiz.";
      startQuizButton.classList.add("hidden");
      viewRankingButton.classList.remove("hidden");
    } else {
      lobbyMessage.textContent = isHost ? "Sala criada. Liberte o lobby para permitir entrada." : "Aguardando o anfitrião liberar a sala.";
      startQuizButton.classList.add("hidden");
      viewRankingButton.classList.add("hidden");
    }

    startGameButton.classList.toggle("hidden", !isHost || data.status === "started");
  });
}

function subscribePlayers() {
  if (playersListener) {
    playersListener();
  }
  playersListener = playersRef.orderBy("joinedAt").onSnapshot((snapshot) => {
    lobbyPlayers.innerHTML = "";
    snapshot.forEach((doc) => {
      const player = doc.data();
      const item = document.createElement("div");
      item.className = "player-item";
      item.innerHTML = `<span>${player.name}</span><span>${player.score || 0} pts</span>`;
      lobbyPlayers.appendChild(item);
    });
  });
}

function updateLobbyScreen() {
  lobbyRoomCode.textContent = roomId;
  lobbyPlayerName.textContent = playerName;
  lobbyStatus.textContent = "Sala carregada";
}

function openLobby() {
  // Ao liberar o lobby, entra na sala e muda para tela de lobby
  roomRef.update({ status: "waiting" }).then(() => {
    subscribeRoom();
    subscribePlayers();
    updateLobbyScreen();
    showScreen("lobby");
  }).catch((error) => alert("Erro ao liberar lobby: " + error.message));
}

function startGame() {
  roomRef.update({ status: "started", startedAt: Date.now() }).catch((error) => alert("Erro ao iniciar o quiz: " + error.message));
}

function startQuiz() {
  activeQuestionIndex = 0;
  currentScore = 0;
  renderQuestion();
  showScreen("quiz");
}

function renderQuestion() {
  clearInterval(questionTimerId);
  const question = questions[activeQuestionIndex];
  if (!question) {
    finishQuiz();
    return;
  }

  questionNumber.textContent = activeQuestionIndex + 1;
  totalQuestions.textContent = questions.length;
  questionText.textContent = question.q;
  currentScoreLabel.textContent = currentScore;
  questionTimer.textContent = "20";
  answersContainer.innerHTML = "";

  question.a.forEach((answerText, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.textContent = answerText;
    button.addEventListener("click", () => selectAnswer(index));
    answersContainer.appendChild(button);
  });

  questionStartTimestamp = Date.now();
  questionTimerId = setInterval(updateTimer, 250);
}

function updateTimer() {
  const elapsed = Math.floor((Date.now() - questionStartTimestamp) / 1000);
  const remaining = Math.max(0, 20 - elapsed);
  questionTimer.textContent = remaining;
  if (remaining <= 0) {
    clearInterval(questionTimerId);
    handleAnswer(null);
  }
}

function selectAnswer(answerIndex) {
  clearInterval(questionTimerId);
  handleAnswer(answerIndex);
}

function calculatePoints(elapsedSeconds, correct) {
  if (!correct) return 0;
  if (elapsedSeconds <= 8) return 900;
  if (elapsedSeconds <= 14) return 600;
  if (elapsedSeconds <= 18) return 400;
  return 200;
}

function handleAnswer(answerIndex) {
  const question = questions[activeQuestionIndex];
  const elapsed = Math.min(20, Math.floor((Date.now() - questionStartTimestamp) / 1000));
  const correct = answerIndex === question.correct;
  const points = calculatePoints(elapsed, correct);
  currentScore += points;
  updatePlayerScore(currentScore);

  const buttons = Array.from(answersContainer.children);
  buttons.forEach((button, index) => {
    if (index === question.correct) {
      button.classList.add("correct");
    } else if (index === answerIndex) {
      button.classList.add("wrong");
    }
    button.disabled = true;
  });

  currentScoreLabel.textContent = currentScore;
  setTimeout(() => {
    activeQuestionIndex += 1;
    renderQuestion();
  }, 900);
}

function updatePlayerScore(score) {
  playersRef.doc(playerId).update({ score }).catch((error) => console.warn("Falha ao atualizar score", error));
}

function finishQuiz() {
  playersRef.doc(playerId).update({ score: currentScore, finished: true, finishedAt: Date.now() }).catch((error) => console.warn("Erro finalizando quiz", error));
  finalScoreLabel.textContent = `${currentScore} pontos`;
  showScreen("result");
}

function showRanking() {
  rankingList.innerHTML = "";
  playersRef.orderBy("score", "desc").get().then((snapshot) => {
    let position = 1;
    snapshot.forEach((doc) => {
      const player = doc.data();
      const item = document.createElement("div");
      item.className = "rank-item";
      item.innerHTML = `<span>#${position} ${player.name}</span><span>${player.score || 0} pts</span>`;
      rankingList.appendChild(item);
      position += 1;
    });
    showScreen("ranking");
  });
}

function resetState() {
  clearInterval(questionTimerId);
  if (roomListener) roomListener();
  if (playersListener) playersListener();
  roomListener = null;
  playersListener = null;
  roomId = null;
  playerId = null;
  playerName = null;
  isHost = false;
  questionStartTimestamp = null;
  currentScore = 0;
  activeQuestionIndex = 0;
  roomRef = null;
  playersRef = null;
}

function init() {
  resetCurrentPlayer();

  const params = new URLSearchParams(window.location.search);
  const roomParam = params.get("room");
  if (roomParam) {
    joinRoomCodeInput.value = roomParam.toUpperCase();
  }

  createRoomButton.addEventListener("click", createRoom);
  const testBtn = document.getElementById('test-firebase-btn');
  if (testBtn) testBtn.addEventListener('click', testFirebaseConnection);
  openLobbyButton.addEventListener("click", openLobby);
  joinRoomButton.addEventListener("click", () => {
    const code = joinRoomCodeInput.value.trim().toUpperCase();
    const name = joinPlayerNameInput.value.trim();
    if (!code) return alert("Digite o código da sala.");
    if (!name) return alert("Digite seu nome.");
    joinRoom(code, name);
  });
  startGameButton.addEventListener("click", startGame);
  startQuizButton.addEventListener("click", startQuiz);
  viewRankingButton.addEventListener("click", showRanking);
  seeRankingButton.addEventListener("click", showRanking);
  playAgainButton.addEventListener("click", () => window.location.reload());
  rankingBackButton.addEventListener("click", () => showScreen("lobby"));

  // Gerar QR code inicial com a URL da página
  const qrcodeDiv = document.getElementById("qrcode");
  const qrcodeNote = document.getElementById("qrcode-note");
  const qrcodeUrl = document.getElementById("qrcode-url");
  
  if (qrcodeDiv && !roomParam) {
    qrCode = new QRCode(qrcodeDiv, {
      text: window.location.href,
      width: 128,
      height: 128,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });
  }

  if (qrcodeNote) {
    qrcodeNote.innerText = 'Escaneie o QR code com outro aparelho para abrir este jogo.';
  }

  if (qrcodeUrl) {
    qrcodeUrl.innerHTML = `Link do jogo: <span style="word-break: break-all;">${window.location.href}</span>`;
  }

  if (roomParam && playerName) {
    joinRoom(roomParam, playerName);
  }
}

window.addEventListener("DOMContentLoaded", init);
