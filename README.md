# Quiz de Alavancas

Projeto de jogo estilo Kahoot para escola com QR Code, lobby e ranking em Firebase.

## Estrutura

- `index.html` — interface do jogo.
- `styles.css` — layout responsivo e visual moderno.
- `app.js` — lógica do lobby, quiz, pontuação e ranking.
- `firebase-config.js` — configuração do Firebase (substitua pelos dados do seu projeto).

## Como usar

1. Abra `firebase-config.js` e cole os valores do seu projeto Firebase:
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `storageBucket`
   - `messagingSenderId`
   - `appId`

2. Garanta que o Firestore esteja habilitado no seu projeto Firebase.

3. Execute com um servidor local para evitar problemas de CORS e funcionamento do Firebase. Por exemplo:

```powershell
cd "c:\Users\prifa\OneDrive\Desktop\RuyStevan"
python -m http.server 5500
```

4. Abra o navegador em `http://127.0.0.1:5500`.

## Como funciona

- O primeiro jogador cria a sala e gera um QR Code.
- Os demais jogadores escaneiam o QR Code e entram com o nome.
- O anfitrião libera o lobby para iniciar o quiz.
- Cada resposta dentro de 20 segundos gera pontuação:
  - Até 8 segundos: 900 pontos
  - Até 14 segundos: 600 pontos
  - Até 18 segundos: 400 pontos
  - Até 20 segundos: 200 pontos
- Ao final, a pontuação é salva no Firestore e aparece no ranking.

## Observações

- O jogo usa Firestore no modo simples. Ajuste as regras de segurança conforme necessário.
- O QR Code é gerado automaticamente com a URL da sala.
