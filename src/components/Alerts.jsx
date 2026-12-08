export default function Alerts() {
  const mois = new Date().getMonth() + 1;
  const alerts = [];

  if (mois >= 11 || mois <= 1)
    alerts.push({
      icon: "🌱",
      title: "Vanim-potoana famafazana",
      message: "Fotoana mety hamafazana (vary, katsaka)"
    });
  if (mois >= 4 && mois <= 6)
    alerts.push({
      icon: "🌾",
      title: "Vanim-potoana fanangonana vokatra",
      message: "Fotoana mety hanangonana vokatra"
    });
  if (mois >= 12 || mois <= 3)
    alerts.push({
      icon: "🌧",
      title: "Misy orambe",
      message: "Tandremo ny rano be sy ny fahasimban'ny voly"
    });
  alerts.push({
    icon: "🐛",
    title: "Bibikely mpanimba",
    message: "Jereo matetika ny ravina sy ny taho"
  });

  const detailedInfo = [
    {
      icon: "🌍",
      title: "Loza sy sakana lehibe",
      items: [
        "Fiovan'ny toetrandro : Fahamainana miverimberina (avy atsimo), tafiotra, izay miteraka fahaverezan'ny vokatra sy fifindra-monina.",
        "Fampitomboana vokatra ambany : Vokatry ny fomba fambolena tsy mifanaraka sy vokatra ambany.",
        "Fikorontanan'ny tany : Monokôltiora, fampiasana zezika sy fanafody be loatra.",
        "Loza ara-pahasalamana : Aretin'ny zavamaniry (oh: aretin'ny vary), bibikely manimba."
      ]
    },
    {
      icon: "💡",
      title: "Hetsika sy loharanon-karena ho an'ny tantsaha",
      items: [
        "PARM : Miasa miaraka amin'i Madagasikara mba hamantarana ny loza sy hanamafy ny fahaiza-manao.",
        "Tranoben'ny Tantsaha Mpamokatra (TTM) : Fampiroboroboana ny ambanivohitra, digitalisation, fambolena maharitra.",
        "Tetikasa Tantsaha Mazava : Fanohanana ara-teknika, fiofanana ary fikarohana tsena ho an'ny tantsaha amin'ny alalan'ny fanavaozana.",
        "Agritech : Fanavaozana ara-nomerika ny tontolo ambanivohitra.",
        "Tetikasa pilot : Fanavaozana amin'ny agroforesterie sy ny fampitomboana karazana voly."
      ]
    },
    {
      icon: "📚",
      title: "Ahoana ny fomba hahazoana fampahalalana",
      items: [
        "Araho ny mpandraharaha eo an-toerana : Tranoben'ny Tantsaha amin'ny alalan'ny tambajotra sosialy.",
        "Mifandraisa amin'ny tetikasa : Tetikasa Tantsaha Mazava.",
        "Mijery fampahalalana eo an-toerana : Fampandrenesana momba ny toetrandro sy ny fambolena.",
        "Mianara fomba maharitra : Fampitomboana karazana voly, agro-écologie mba hampihenana ny loza."
      ]
    }
  ];

  return (
    <section style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>⚠️ Filazana ho an'ny tantsaha</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px", marginBottom: "30px" }}>
        {alerts.map((alert, index) => (
          <div
            key={index}
            style={{
              flex: "1 1 200px",
              background: "#f9f9f9",
              borderRadius: "10px",
              padding: "15px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              transition: "transform 0.2s",
            }}
          >
            <span style={{ fontSize: "2rem" }}>{alert.icon}</span>
            <h4 style={{ margin: "10px 0" }}>{alert.title}</h4>
            <p>{alert.message}</p>
          </div>
        ))}
      </div>

      <div>
        {detailedInfo.map((section, idx) => (
          <div
            key={idx}
            style={{
              background: "#fffef0",
              borderLeft: "5px solid #4caf50",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
            }}
          >
            <h3 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "1.5rem" }}>{section.icon}</span>
              {section.title}
            </h3>
            <ul style={{ marginTop: "10px", paddingLeft: "20px", lineHeight: "1.6" }}>
              {section.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
