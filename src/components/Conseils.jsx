export default function Conseils() {
  const conseils = [
    {
      titre: "Famafazana vary",
      texte: "Famafazana ny vary ao aorian'ny orana mba hahatsara ny fahavokarany.",
      youtube: "https://www.youtube.com/embed/X510JKyC-_w"
    },
    {
      titre: "Ady amin'ny bibikely mpanimba",
      texte: "Zahao matetika ny ravin-kazo ary esory ny bibikely.",
      youtube: "https://www.youtube.com/embed/4WCv9ONgyYQ"
    }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}> Torohevitra momba ny fambolena</h2>

      {conseils.map((c, i) => (
        <div className="card conseil" key={i}>
          <h3>{c.titre}</h3>
          <p>{c.texte}</p>

          <div className="video-container">
            <iframe
              src={c.youtube}
              title={c.titre}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      ))}
    </div>
  );
}
