const AVATARS = ["🦊", "🐼", "🐸", "🐙", "🦁", "🦄", "🐨", "🐲", "🐧", "🐯", "🦝", "🦉"];
const COLORS = ["#ff595e", "#ffca3a", "#8ac926", "#1982c4", "#6a4c93", "#ff70a6", "#00bbf9", "#f3722c"];

const DEFAULT_QUESTIONS = [
  {
    id: "q1",
    category: "Culture & Cinéma",
    question: "Quel réalisateur a signé les films *Pulp Fiction*, *Kill Bill* et *Once Upon a Time in Hollywood* ?",
    options: ["Christopher Nolan", "Quentin Tarantino", "Martin Scorsese", "Denis Villeneuve"],
    correctIndex: 1,
    durationSec: 15
  },
  {
    id: "q2",
    category: "Sciences & Espace",
    question: "Quelle planète de notre Système solaire possède le plus grand nombre de lunes confirmées ?",
    options: ["Jupiter", "Uranus", "Saturne", "Neptune"],
    correctIndex: 2,
    durationSec: 15
  },
  {
    id: "q3",
    category: "Géographie",
    question: "Quelle est la capitale du Canada ?",
    options: ["Toronto", "Vancouver", "Montréal", "Ottawa"],
    correctIndex: 3,
    durationSec: 15
  },
  {
    id: "q4",
    category: "Musique & Pop",
    question: "Quel duo français a sorti l'album *Discovery* en 2001 avec les titres *One More Time* et *Harder, Better, Faster, Stronger* ?",
    options: ["Justice", "Daft Punk", "Air", "Phoenix"],
    correctIndex: 1,
    durationSec: 15
  },
  {
    id: "q5",
    category: "Jeux & Divertissement",
    question: "Dans le jeu de société *Skyjo*, quel est le score maximal possible sur une carte ?",
    options: ["10", "12", "15", "20"],
    correctIndex: 1,
    durationSec: 15
  },
  {
    id: "q6",
    category: "Histoire",
    question: "En quelle année l'homme a-t-il posé le pied sur la Lune pour la première fois ?",
    options: ["1965", "1969", "1971", "1973"],
    correctIndex: 1,
    durationSec: 15
  },
  {
    id: "q7",
    category: "Gastronomie",
    question: "Quel fromage français est traditionnellement utilisé dans une véritable tartiflette savoyarde ?",
    options: ["Le Comté", "Le Reblochon", "Le Beaufort", "Le Morbier"],
    correctIndex: 1,
    durationSec: 15
  },
  {
    id: "q8",
    category: "Tech & Web",
    question: "Quel protocole permet une communication bidirectionnelle persistante en temps réel sur une connexion TCP ?",
    options: ["HTTP/1.0", "FTP", "WebSocket", "SMTP"],
    correctIndex: 2,
    durationSec: 15
  }
];

function sanitizeCode(raw) {
  return String(raw || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 6);
}

function sanitizeName(raw) {
  const clean = String(raw || "").trim().replace(/\s+/g, " ").slice(0, 18);
  return clean || "Joueur";
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/new-room") {
      const code = generateRoomCode();
      const id = env.ROOM.idFromName(code);
      const stub = env.ROOM.get(id);
      await stub.fetch(new Request("https://room.internal/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      }));
      return jsonResponse({ code });
    }

    if (url.pathname === "/ws") {
      const upgradeHeader = request.headers.get("Upgrade");
      if (!upgradeHeader || upgradeHeader.toLowerCase() !== "websocket") {
        return new Response("Expected WebSocket upgrade", { status: 426 });
      }
      const code = sanitizeCode(url.searchParams.get("code"));
      if (!code || code.length < 4) {
        return new Response("Invalid room code", { status: 400 });
      }
      const id = env.ROOM.idFromName(code);
      const stub = env.ROOM.get(id);
      return stub.fetch(request);
    }

    return env.ASSETS.fetch(request);
  }
};

function generateRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 4; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export class Room {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.sessions = new Map(); // ws -> { clientId, role, playerId }
    this.state = null;
    this.timerHandle = null;
  }

  async ensureState(codeFallback = "ROOM") {
    if (this.state) return this.state;
    const stored = await this.ctx.storage.get("roomState");
    if (stored) {
      this.state = stored;
    } else {
      this.state = this.createInitialState(codeFallback);
      await this.persist();
    }
    return this.state;
  }

  createInitialState(code) {
    return {
      code: sanitizeCode(code) || "QUIZ",
      phase: "lobby", // "lobby" | "question" | "reveal" | "podium"
      questionIndex: 0,
      questions: DEFAULT_QUESTIONS.map((q) => ({ ...q })),
      questionEndsAt: null,
      players: {}, // playerId -> { id, name, avatar, color, score, streak, lastAnswer, lastPoints, connected }
      answers: {}, // playerId -> { optionIndex, submittedAt, pointsEarned, isCorrect }
      buzzes: [], // [{ playerId, name, avatar, at }]
      buzzerMode: false
    };
  }

  async persist() {
    await this.ctx.storage.put("roomState", this.state);
  }

  async fetch(request) {
    const url = new URL(request.url);
    const state = await this.ensureState();

    if (url.pathname === "/init" && request.method === "POST") {
      try {
        const body = await request.json();
        if (body && body.code) {
          state.code = sanitizeCode(body.code);
          await this.persist();
        }
      } catch (_) {}
      return jsonResponse({ ok: true, code: state.code });
    }

    if (url.pathname === "/ws") {
      const role = url.searchParams.get("role") === "host" ? "host" : "player";
      const clientId = String(url.searchParams.get("clientId") || crypto.randomUUID()).slice(0, 64);
      const requestedName = sanitizeName(url.searchParams.get("name") || "");
      const requestedAvatar = url.searchParams.get("avatar");
      const requestedColor = url.searchParams.get("color");

      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      server.accept();

      let playerId = null;
      if (role === "player") {
        playerId = clientId;
        const existing = state.players[playerId];
        const idx = Object.keys(state.players).length;
        state.players[playerId] = {
          id: playerId,
          name: requestedName || (existing ? existing.name : `Joueur ${idx + 1}`),
          avatar: AVATARS.includes(requestedAvatar)
            ? requestedAvatar
            : (existing ? existing.avatar : AVATARS[idx % AVATARS.length]),
          color: COLORS.includes(requestedColor)
            ? requestedColor
            : (existing ? existing.color : COLORS[idx % COLORS.length]),
          score: existing ? existing.score : 0,
          streak: existing ? existing.streak : 0,
          lastAnswer: existing ? existing.lastAnswer : null,
          lastPoints: existing ? existing.lastPoints : 0,
          connected: true
        };
        await this.persist();
      }

      this.sessions.set(server, { clientId, role, playerId });

      server.addEventListener("message", async (event) => {
        try {
          const msg = JSON.parse(typeof event.data === "string" ? event.data : "{}");
          await this.handleMessage(server, msg);
        } catch (err) {
          this.send(server, { type: "error", message: "Message invalide" });
        }
      });

      const onClose = async () => {
        const meta = this.sessions.get(server);
        this.sessions.delete(server);
        if (meta && meta.role === "player" && meta.playerId && state.players[meta.playerId]) {
          // Keep player in scoreboard briefly in case of quick mobile reconnect, mark disconnected
          const stillConnected = Array.from(this.sessions.values()).some(
            (s) => s.playerId === meta.playerId
          );
          if (!stillConnected) {
            state.players[meta.playerId].connected = false;
            await this.persist();
            this.broadcastState();
          }
        }
      };

      server.addEventListener("close", onClose);
      server.addEventListener("error", onClose);

      this.send(server, {
        type: "welcome",
        role,
        playerId,
        code: state.code
      });
      this.sendStateTo(server, role, playerId);
      if (role === "player") {
        this.broadcastState();
      }

      return new Response(null, { status: 101, webSocket: client });
    }

    return new Response("Not found", { status: 404 });
  }

  async handleMessage(ws, msg) {
    const meta = this.sessions.get(ws);
    if (!meta || !msg || typeof msg.type !== "string") return;
    const state = await this.ensureState();

    if (msg.type === "ping") {
      this.send(ws, { type: "pong", t: Date.now() });
      return;
    }

    // Player actions
    if (meta.role === "player" && meta.playerId) {
      const player = state.players[meta.playerId];
      if (!player) return;

      if (msg.type === "update_profile") {
        if (msg.name !== undefined) player.name = sanitizeName(msg.name);
        if (msg.avatar && AVATARS.includes(msg.avatar)) player.avatar = msg.avatar;
        if (msg.color && COLORS.includes(msg.color)) player.color = msg.color;
        await this.persist();
        this.broadcastState();
        return;
      }

      if (msg.type === "answer" && state.phase === "question") {
        const optionIndex = Number(msg.optionIndex);
        const q = state.questions[state.questionIndex];
        if (!q || !Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= q.options.length) {
          return;
        }
        if (state.answers[meta.playerId]) {
          return; // Already answered this question
        }
        const now = Date.now();
        const remainingMs = Math.max(0, (state.questionEndsAt || now) - now);
        const totalMs = Math.max(1000, (q.durationSec || 15) * 1000);
        const speedRatio = Math.min(1, remainingMs / totalMs);
        const isCorrect = optionIndex === q.correctIndex;

        let pointsEarned = 0;
        if (isCorrect) {
          player.streak = (player.streak || 0) + 1;
          const streakBonus = Math.min(250, (player.streak - 1) * 50);
          pointsEarned = Math.round(500 + 500 * speedRatio + streakBonus);
          player.score = (player.score || 0) + pointsEarned;
        } else {
          player.streak = 0;
        }

        player.lastAnswer = optionIndex;
        player.lastPoints = pointsEarned;

        state.answers[meta.playerId] = {
          optionIndex,
          submittedAt: now,
          pointsEarned,
          isCorrect
        };

        await this.persist();
        this.send(ws, {
          type: "answer_recorded",
          optionIndex,
          isCorrect,
          pointsEarned,
          streak: player.streak
        });
        this.broadcastState();

        // Auto-reveal if every connected player has answered
        const connectedPlayers = Object.values(state.players).filter((p) => p.connected);
        if (
          connectedPlayers.length > 0 &&
          connectedPlayers.every((p) => Boolean(state.answers[p.id]))
        ) {
          await this.revealCurrentQuestion();
        }
        return;
      }

      if (msg.type === "buzz" && state.phase === "question") {
        const alreadyBuzzed = state.buzzes.some((b) => b.playerId === meta.playerId);
        if (!alreadyBuzzed) {
          state.buzzes.push({
            playerId: player.id,
            name: player.name,
            avatar: player.avatar,
            at: Date.now()
          });
          await this.persist();
          this.broadcastState();
        }
        return;
      }
    }

    // Host actions
    if (meta.role === "host") {
      if (msg.type === "set_buzzer_mode") {
        state.buzzerMode = Boolean(msg.enabled);
        await this.persist();
        this.broadcastState();
        return;
      }

      if (msg.type === "add_custom_questions" && Array.isArray(msg.questions)) {
        const valid = msg.questions
          .filter(
            (item) =>
              item &&
              typeof item.question === "string" &&
              item.question.trim().length > 0 &&
              Array.isArray(item.options) &&
              item.options.length >= 2 &&
              Number.isInteger(item.correctIndex) &&
              item.correctIndex >= 0 &&
              item.correctIndex < item.options.length
          )
          .slice(0, 30)
          .map((item, idx) => ({
            id: `custom_${Date.now()}_${idx}`,
            category: String(item.category || "Partie perso").slice(0, 32),
            question: String(item.question).trim().slice(0, 240),
            options: item.options.slice(0, 4).map((o) => String(o).trim().slice(0, 90)),
            correctIndex: item.correctIndex,
            durationSec: Math.min(60, Math.max(5, Number(item.durationSec) || 15))
          }));

        if (valid.length > 0) {
          state.questions = valid;
          state.questionIndex = 0;
          state.phase = "lobby";
          state.answers = {};
          state.buzzes = [];
          for (const p of Object.values(state.players)) {
            p.score = 0;
            p.streak = 0;
            p.lastAnswer = null;
            p.lastPoints = 0;
          }
          await this.persist();
          this.broadcastState();
        }
        return;
      }

      if (msg.type === "start_game" || msg.type === "next_question") {
        const targetIndex =
          msg.type === "start_game" ? 0 : state.questionIndex + 1;

        if (targetIndex >= state.questions.length) {
          this.clearQuestionTimer();
          state.phase = "podium";
          state.questionEndsAt = null;
          await this.persist();
          this.broadcastState();
          return;
        }

        state.questionIndex = targetIndex;
        state.phase = "question";
        state.answers = {};
        state.buzzes = [];
        const q = state.questions[state.questionIndex];
        const durationSec = Number(q.durationSec) || 15;
        state.questionEndsAt = Date.now() + durationSec * 1000;

        for (const p of Object.values(state.players)) {
          p.lastAnswer = null;
          p.lastPoints = 0;
        }

        await this.persist();
        this.scheduleQuestionTimeout(durationSec * 1000);
        this.broadcastState();
        return;
      }

      if (msg.type === "reveal_answer") {
        await this.revealCurrentQuestion();
        return;
      }

      if (msg.type === "show_podium") {
        this.clearQuestionTimer();
        state.phase = "podium";
        state.questionEndsAt = null;
        await this.persist();
        this.broadcastState();
        return;
      }

      if (msg.type === "reset_game") {
        this.clearQuestionTimer();
        state.phase = "lobby";
        state.questionIndex = 0;
        state.answers = {};
        state.buzzes = [];
        state.questionEndsAt = null;
        for (const p of Object.values(state.players)) {
          p.score = 0;
          p.streak = 0;
          p.lastAnswer = null;
          p.lastPoints = 0;
        }
        await this.persist();
        this.broadcastState();
        return;
      }
    }
  }

  scheduleQuestionTimeout(delayMs) {
    this.clearQuestionTimer();
    this.timerHandle = setTimeout(async () => {
      const state = await this.ensureState();
      if (state.phase === "question") {
        await this.revealCurrentQuestion();
      }
    }, Math.max(500, delayMs));
  }

  clearQuestionTimer() {
    if (this.timerHandle) {
      clearTimeout(this.timerHandle);
      this.timerHandle = null;
    }
  }

  async revealCurrentQuestion() {
    this.clearQuestionTimer();
    const state = await this.ensureState();
    state.phase = "reveal";
    state.questionEndsAt = null;
    await this.persist();
    this.broadcastState();
  }

  buildViewFor(role, playerId) {
    const state = this.state;
    const q = state.questions[state.questionIndex] || null;
    const leaderboard = Object.values(state.players)
      .sort((a, b) => (b.score || 0) - (a.score || 0))
      .map((p) => ({
        id: p.id,
        name: p.name,
        avatar: p.avatar,
        color: p.color,
        score: p.score || 0,
        streak: p.streak || 0,
        connected: Boolean(p.connected),
        answered: Boolean(state.answers[p.id]),
        lastPoints: p.lastPoints || 0
      }));

    const optionCounts = q ? q.options.map(() => 0) : [];
    for (const ans of Object.values(state.answers)) {
      if (typeof ans.optionIndex === "number" && optionCounts[ans.optionIndex] !== undefined) {
        optionCounts[ans.optionIndex] += 1;
      }
    }

    const questionPayload = q
      ? {
          id: q.id,
          category: q.category,
          question: q.question,
          options: q.options,
          durationSec: q.durationSec || 15,
          correctIndex: state.phase === "reveal" || role === "host" ? q.correctIndex : null
        }
      : null;

    const myPlayer = playerId ? state.players[playerId] || null : null;
    const myAnswer = playerId ? state.answers[playerId] || null : null;

    return {
      type: "state",
      code: state.code,
      phase: state.phase,
      questionIndex: state.questionIndex,
      totalQuestions: state.questions.length,
      questionEndsAt: state.questionEndsAt,
      serverNow: Date.now(),
      buzzerMode: state.buzzerMode,
      buzzes: state.buzzes,
      question: questionPayload,
      optionCounts,
      answerCount: Object.keys(state.answers).length,
      leaderboard,
      me: myPlayer
        ? {
            id: myPlayer.id,
            name: myPlayer.name,
            avatar: myPlayer.avatar,
            color: myPlayer.color,
            score: myPlayer.score || 0,
            streak: myPlayer.streak || 0,
            lastPoints: myPlayer.lastPoints || 0,
            answered: Boolean(myAnswer),
            selectedOption: myAnswer ? myAnswer.optionIndex : null,
            isCorrect: myAnswer && state.phase === "reveal" ? myAnswer.isCorrect : null
          }
        : null
    };
  }

  send(ws, payload) {
    try {
      ws.send(JSON.stringify(payload));
    } catch (_) {}
  }

  sendStateTo(ws, role, playerId) {
    this.send(ws, this.buildViewFor(role, playerId));
  }

  broadcastState() {
    for (const [ws, meta] of this.sessions.entries()) {
      this.sendStateTo(ws, meta.role, meta.playerId);
    }
  }
}
