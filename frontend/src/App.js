import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/api/profile")

      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  if (!data) return <h2 style={{textAlign:"center"}}>Loading...</h2>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>{data.name}</h1>
        <h3>{data.role}</h3>
        <p>Intern at <b>{data.company}</b></p>

        <h4>Technologies</h4>
        <div>
          {data.skills.map(skill => (
            <span key={skill} style={styles.badge}>{skill}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f8fafc"
  },
  card: {
    padding: 30,
    borderRadius: 12,
    background: "white",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
  },
  badge: {
    margin: 5,
    padding: "6px 14px",
    background: "#e0f2fe",
    borderRadius: 20,
    display: "inline-block"
  }
};

export default App;
