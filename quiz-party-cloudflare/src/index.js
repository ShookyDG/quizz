export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/questions") {
      return Response.json(QUESTIONS, {
        headers: { "Cache-Control": "no-store" }
      });
    }

    if (url.pathname === "/api/health") {
      return Response.json({ ok: true, service: "quiz-party-cloudflare" });
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not found", { status: 404 });
  }
};

const QUESTIONS = [
  {
    id: 1,
    category: "Culture & Divertissement",
    question: "Quel studio d'animation a sorti Le Voyage de Chihiro en 2001 ?",
    options: ["Pixar", "Studio Ghibli", "DreamWorks", "Aardman"],
    answer: 1
  },
  {
    id: 2,
    category: "Sciences & Espace",
    question: "Quelle planète de notre système solaire possède le plus de lunes connues ?",
    options: ["Mars", "Vénus", "Saturne", "Mercure"],
    answer: 2
  },
  {
    id: 3,
    category: "Musique",
    question: "Dans quelle décennie le groupe Daft Punk a-t-il sorti l'album Discovery ?",
    options: ["Années 1980", "Années 1990", "Années 2000", "Années 2010"],
    answer: 2
  },
  {
    id: 4,
    category: "Géographie",
    question: "Quelle est la capitale de la Suède ?",
    options: ["Oslo", "Copenhague", "Helsinki", "Stockholm"],
    answer: 3
  }
];
