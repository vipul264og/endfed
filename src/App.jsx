import { useEffect, useState } from 'react';
import "./App.css";  // <-- important for styling

function App() {

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then(data => {
        setStudents(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 className="loading">Loading Students...</h2>;
  if (error) return <h2 className="error">Error: {error}</h2>;

  return (
    <div className="wrapper">

      <h1 className="title">📚 Student Records</h1>

      <div className="card-container">
        {students.map(s => (
          <div key={s.id} className="card">
            <h3>{s.name}</h3>
            <p><strong>Email:</strong> {s.email}</p>
            <p><strong>Phone:</strong> {s.phone}</p>
            <p><strong>City:</strong> {s.address.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
