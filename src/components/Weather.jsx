import { useEffect, useState } from "react";

export default function Weather() {
  const [weather, setWeather] = useState(null);
  const [offline, setOffline] = useState(false);
  const [city, setCity] = useState(""); 
  const apiKey = "be321383e2cb9509c2dbd75bba939f66";

  const weatherTranslations = {
    "clear sky": "Mazava ny lanitra",
    "few clouds": "Rahona kely",
    "scattered clouds": "Rahona miparitaka",
    "broken clouds": "Rahona be",
    "shower rain": "Orana mifotsy",
    "rain": "Orana",
    "thunderstorm": "Tselatra sy orana",
    "snow": "Rano mangatsiaka",
    "mist": "Rahona manjavozavo",
    "overcast clouds": "Rahona manarona",
    "light rain": "Orana malefaka",
    "moderate rain": "Orana antonony",
    "heavy intensity rain": "Orana be",
    "very heavy rain": "Orana be dia be",
    "extreme rain": "Orana mahery vaika",
    "freezing rain": "Orana mangatsiaka",
    "light snow": "Rano mangatsiaka malefaka",
    "heavy snow": "Rano mangatsiaka be",
    "sleet": "Rano mangatsiaka sy orana",
    "fog": "Ratsy fahitana",
    "haze": "Rahona manjavozavo",
    "sand": "Tany",
    "dust": "Vovoka",
    "ash": "Lavenona",
    "squalls": "Rivotra mahery",
    "tornado": "Tornado",
  };

  const translateWeather = (desc) => {
    return weatherTranslations[desc] || desc;
  };

  const readCache = () => {
    try {
      const raw = localStorage.getItem("weather");
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  };

  const saveCache = (payload) => {
    try {
      localStorage.setItem("weather", JSON.stringify(payload));
    } catch(error) {
      console.error("Erreur sauvegarde cache météo :", error);
    }
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=en`
      );
      if (!res.ok) throw new Error("Erreur API");
      const data = await res.json();
      const payload = { data, timestamp: Date.now() };
      saveCache(payload);
      setWeather(payload);
      setOffline(false);
    } catch {
      const cached = readCache();
      if (cached) {
        setWeather(cached);
        setOffline(true);
      }
    }
  };

  const fetchWeatherByCity = async (cityName) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric&lang=fr`
      );
      if (!res.ok) throw new Error("Erreur API");
      const data = await res.json();
      const payload = { data, timestamp: Date.now() };
      saveCache(payload);
      setWeather(payload);
      setOffline(false);
    } catch {
      const cached = readCache();
      if (cached) {
        setWeather(cached);
        setOffline(true);
      }
    }
  };

  useEffect(() => {
    if (!navigator.onLine) {
      const cached = readCache();
      if (cached) {
        setWeather(cached);
        setOffline(true);
      }
      return;
    }

    if (!city) {
      // En démonstration, la météo d'Antananarivo est affichée directement.
      fetchWeatherByCoords(-18.8792, 47.5078);
    }
  }, [city]); 


  if (!weather) return <p>Maka ny toetr’andro...</p>;

  const info = weather.data.weather[0];
  const temp = weather.data.main.temp;

  return (
    <section className="card">
      {offline && <p style={{ color: "orange" }}>Tsy misy mpifandray-angon-drakitra voatahiry o</p>}

      <input
        type="text"
        placeholder="Mampidira anarana tanàna"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={() => fetchWeatherByCity(city)}>Fikarohana</button>

      <img
        src={`https://openweathermap.org/img/wn/${info.icon}@2x.png`}
        alt="icone"
      />
      <p>🌡 {Math.round(temp)} °C</p>
      <p>{translateWeather(info.description)}</p>
      <p>Fanavaozana farany : {new Date(weather.timestamp).toLocaleDateString("fr-FR")}</p>
    </section>
  );
}
