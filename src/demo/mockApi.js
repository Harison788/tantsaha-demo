// Couche de démonstration pour Tantsaha Connect.
// Reproduit l'API du journal et la météo afin que l'application
// fonctionne en ligne (GitHub Pages) sans back-end.

const JOURNAL_KEY = "tantsaha_demo_journal";
const WEATHER_KEY = "weather";

const NOTES_DEMO = [
  {
    id: 1,
    user_id: 1,
    note: "Namboly vary tao amin'ny tanimbary avaratra. Ny andro dia tsara, nisy orana kely ny alina.",
    date: "2026-05-14T08:30:00",
  },
  {
    id: 2,
    user_id: 1,
    note: "Nanjary zezika ny voly katsaka. Hita fa misy bibikely kely ny ravina, tokony hojerena rahampitso.",
    date: "2026-06-02T16:10:00",
  },
  {
    id: 3,
    user_id: 1,
    note: "Fanangonana vokatra: vary 12 harona, katsaka 5 harona. Varotra atao amin'ny tsena eo an-toerana.",
    date: "2026-07-20T09:45:00",
  },
];

function lire(cle, fallback) {
  try {
    const raw = localStorage.getItem(cle);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return fallback;
}

function ecrire(cle, valeur) {
  try { localStorage.setItem(cle, JSON.stringify(valeur)); } catch { /* ignore */ }
}

let notes = lire(JOURNAL_KEY, null) || NOTES_DEMO;
if (!lire(JOURNAL_KEY, null)) ecrire(JOURNAL_KEY, notes);

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

const METEO_DEMO = {
  coord: { lon: 47.5, lat: -18.9 },
  weather: [{ id: 800, main: "Clear", description: "clear sky", icon: "01d" }],
  main: { temp: 24.5, feels_like: 24.1, temp_min: 22, temp_max: 27, humidity: 65, pressure: 1016 },
  wind: { speed: 3.6, deg: 120 },
  clouds: { all: 5 },
  name: "Antananarivo",
  dt: Math.floor(Date.now() / 1000),
};

const vraiFetch = window.fetch.bind(window);

window.fetch = async (input, init = {}) => {
  const url = typeof input === "string" ? input : input && input.url;
  if (!url) return vraiFetch(input, init);

  // Météo : réponse de démonstration (Antananarivo)
  if (url.startsWith("https://api.openweathermap.org/data/2.5/weather")) {
    const payload = { data: METEO_DEMO, timestamp: Date.now() };
    ecrire(WEATHER_KEY, payload);
    return json(METEO_DEMO);
  }

  // Journal
  if (/^https?:\/\/localhost:5000\/api\/journal/.test(url)) {
    const method = (init.method || "GET").toUpperCase();
    const parsed = new URL(url);
    const path = parsed.pathname;

    if (method === "GET") {
      const userId = Number(path.split("/").filter(Boolean).pop());
      return json({ notes: notes.filter((n) => !userId || n.user_id === userId) });
    }

    if (method === "POST") {
      let body = {};
      try { body = JSON.parse(init.body || "{}"); } catch { /* ignore */ }
      const id = notes.reduce((m, n) => Math.max(m, n.id), 0) + 1;
      const note = {
        id,
        user_id: Number(body.user_id) || 1,
        note: body.note || "",
        date: new Date().toISOString(),
      };
      notes = [note, ...notes];
      ecrire(JOURNAL_KEY, notes);
      return json({ success: true, note });
    }

    if (method === "DELETE") {
      const id = Number(path.split("/").filter(Boolean).pop());
      notes = notes.filter((n) => n.id !== id);
      ecrire(JOURNAL_KEY, notes);
      return json({ success: true });
    }
  }

  return vraiFetch(input, init);
};

// Session et météo de démonstration : l'application s'ouvre déjà connectée.
try {
  if (!localStorage.getItem("user")) {
    localStorage.setItem("user", JSON.stringify({ id: 1, telephone: "034 12 345 67", nom: "Kanto" }));
  }
  if (!localStorage.getItem(WEATHER_KEY)) {
    ecrire(WEATHER_KEY, { data: METEO_DEMO, timestamp: Date.now() - 3600 * 1000 });
  }
} catch { /* ignore */ }
