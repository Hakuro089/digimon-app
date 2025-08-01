import './App.css'; // 👈 IMPORTA LOS ESTILOS
import { useEffect, useState } from 'react';

function App() {
  const [digimons, setDigimons] = useState([]);
  const [search, setSearch] = useState('');

  // Cargar datos de la API al iniciar
  useEffect(() => {
    fetch('https://digimon-api.vercel.app/api/digimon')
      .then(res => res.json())
      .then(data => setDigimons(data));
  }, []);

  // Filtrar por búsqueda
  const filteredDigimons = digimons.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Digidex</h1>
      <input
        type="text"
        placeholder="Buscar Digimon por nombre..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredDigimons.length === 0 ? (
        <p className="not-found">No se encontraron Digimon con ese nombre.</p>
      ) : (
        <div className="card-container">
          {filteredDigimons.map(digimon => (
            <div key={digimon.name} className="card" data-level={digimon.level}>
              <h3>{digimon.name}</h3>
              <img src={digimon.img} alt={digimon.name} />
              <p><strong>Nivel:</strong> {digimon.level}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;

