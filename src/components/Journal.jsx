import { useState, useEffect } from "react";

export default function Journal() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [note, setNote] = useState("");
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchEntries = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/journal/${user.id}`
      );
      const data = await res.json();
      setEntries(data.notes || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const addEntry = async () => {
    if (!note.trim()) return;
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/journal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          note: note,
        }),
      });

      if (res.ok) {
        setNote("");
        fetchEntries();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteEntry = async (id) => {
    if (!window.confirm("Hamafa ity ve ianao ?")) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/journal/${id}`,
        { method: "DELETE" }
      );

      if (res.ok) fetchEntries();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="card" style={{ maxWidth: "600px", margin: "auto" }}>
      <h2> Firaketana ny voly</h2>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Raketo ny asa nataonao..."
      />

      <button onClick={addEntry} disabled={loading}>
        {"Tehirizina"}
      </button> 

      <ul style={{ listStyle: "none", padding: 0 }}>
        {entries.map((e) => (
          <li key={e.id}>
            <small>{new Date(e.date).toLocaleString()}</small>
            <p>{e.note}</p>   
            <button onClick={() => deleteEntry(e.id)}>Fafana</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
