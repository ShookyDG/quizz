import { DurableObject } from "cloudflare:workers";

export default {
  fetch(req, env) {
    const url = new URL(req.url);
    const code = url.searchParams.get("room") || "";
    if (url.pathname === "/ws" && /^[A-Z0-9]{5}$/.test(code))
      return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(req);
    return new Response("Introuvable", { status: 404 });
  }
};

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }
  async fetch(req) {
    if (req.headers.get("Upgrade") !== "websocket") return new Response("WebSocket requis", { status: 426 });
    const [client, server] = Object.values(new WebSocketPair());
    const role = new URL(req.url).searchParams.get("role") === "host" ? "host" : "player";
    this.ctx.acceptWebSocket(server, [role]);
    server.serializeAttachment({ role });
    await this.sync();
    return new Response(null, { status: 101, webSocket: client });
  }
  async webSocketMessage(ws, raw) {
    let m; try { m = JSON.parse(raw); } catch { return; }
    const a = ws.deserializeAttachment();
    if (m.type === "join" && a.role === "player") {
      const name = String(m.name || "").trim().slice(0, 14);
      if (!name || !/^#[0-9a-f]{6}$/i.test(m.color) || !m.id) return;
      const id = String(m.id).slice(0, 40);
      const others = this.ctx.getWebSockets("player").filter(s => s !== ws);
      for (const s of others) if (s.deserializeAttachment()?.id === id) { s.serializeAttachment({ role: "player" }); s.close(4000, "remplacé"); }
      if (others.filter(s => s.deserializeAttachment()?.name).length >= 30) return;
      ws.serializeAttachment({ role: "player", id, name, color: m.color });
    } else if (a.role === "player" && m.type === "leave") {
      ws.serializeAttachment({ role: "player" });
    } else if (a.role === "player" && m.type === "answer" && a.name) {
      for (const h of this.ctx.getWebSockets("host")) h.send(JSON.stringify({ type: "answer", id: a.id, round: m.round, text: String(m.text || "").slice(0, 80) }));
      return;
    } else if (a.role === "host" && m.type === "game") {
      await this.ctx.storage.put("game", m.game);
    } else if (a.role === "host" && (m.type === "menu" || m.type === "lobby")) {
      await this.ctx.storage.put("phase", m.type);
    } else return;
    await this.sync();
  }
  async webSocketClose(ws) { try { ws.close(); } catch {} await this.sync(ws); }
  async webSocketError(ws) { await this.sync(ws); }
  async sync(gone) {
    const phase = (await this.ctx.storage.get("phase")) || "lobby";
    const game = (await this.ctx.storage.get("game")) || null;
    const sockets = this.ctx.getWebSockets().filter(s => s !== gone);
    const players = sockets.map(s => s.deserializeAttachment()).filter(a => a?.name);
    const msg = JSON.stringify({ type: "state", phase, players, game });
    for (const s of sockets) try { s.send(msg); } catch {}
  }
}
