import { useState } from "react";
import "./App.css";
import Login from "./components/Login";
import Weather from "./components/Weather";
import Alerts from "./components/Alerts";
import Journal from "./components/Journal";
import Conseils from "./components/Conseils";



export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [page, setPage] = useState("accueil");

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  const renderPage = () => {
    switch (page) {
      case "meteo":
        return (
          <main>
            <Weather />
          </main>
        );
      case "alertes":
        return <Alerts />;
      case "journal":
        return <Journal />;
      case "conseils":
        return <Conseils />;
      default:
        return (
          <>
            <section className="accueil">
              <div className="accueil-content">
                <h2>
                  Miaraka Mamboly,<br /> Miaraka Mivoatra
                </h2>
                <p>Sehatra natao ho an'ny tantsaha malagasy</p>
                <button className="cta" onClick={() => setPage("meteo")}>
                  Jereo ny toetr’andro anio
                </button>
              </div>
            </section>

            <main>
              <h3 className="section-title">
                Tonga soa eto amin'ny pejy Tantsaha Connect!
              </h3>
              <p className="section-subtitle">
                Ny vokatry ny ezaka no hahazoana ho avy mamiratra
              </p>

              <div className="accueil-grid">
                <div className="card" onClick={() => setPage("meteo")}>
                  
                  <h3>Toetr’andro</h3>
                  <p>Jerena ny toetr’andro isan’andro</p>
                </div>

                <div className="card" onClick={() => setPage("alertes")}>
                  
                  <h3>Fampitandremana</h3>
                  <p>Fisorohana ny loza mety hitranga</p>
                </div>

                <div className="card" onClick={() => setPage("journal")}>
                  
                  <h3>Firaketana</h3>
                  <p>Fanoratana ny asa sy vokatra</p>
                </div>

                <div className="card" onClick={() => setPage("conseils")}>
                  
                  <h3>Torohevitra</h3>
                  <p>Torohevitra ho an'ny tantsaha</p>
                </div>
              </div>
            </main>
          </>
        );
    }
  };

  return (
    <div>
      
      <header>
        <div className="header-left">
          <img src={import.meta.env.BASE_URL + "logo.jpg"} alt="Logo" className="logo" />
          <div>
            <h1>Tantsaha Connect</h1>
            <small>Fampandrosoana ny fambolena malagasy</small>
          </div>
        </div>

        <nav>
          <button onClick={() => setPage("accueil")}>Fandraisana</button>
          <button onClick={() => setPage("meteo")}>Toetr'andro</button>
          <button onClick={() => setPage("alertes")}>Fampitandremana</button>
          <button onClick={() => setPage("journal")}>Firaketana</button>
          <button onClick={() => setPage("conseils")}>Torohevitra</button>
          <button onClick={logout}>Hivoaka</button>
        </nav>
      </header>

      {renderPage()}

      <footer> Tantsaha Connect * Hari 2025 </footer>
    </div>
  );
}
