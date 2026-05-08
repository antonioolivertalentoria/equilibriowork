"use client";
import { useState } from 'react';

const MedidasSelector = () => {
  const [level, setLevel] = useState(1);

  const data = {
    1: { name: "Nivel Organizacional", focus: "Política y Estructura", actions: ["Revisar Política de Prevención", "Capacitar a directivos sobre NOM-035", "Mecanismos de queja anónimos"] },
    2: { name: "Nivel Grupal", focus: "Equipos y Liderazgo", actions: ["Taller de sensibilización para líderes", "Mejora de la comunicación interna", "Dinámicas de integración de equipos"] },
    3: { name: "Nivel Individual", focus: "Apoyo Directo", actions: ["Canalización a servicio médico/psicológico", "Evaluación clínica de casos de riesgo alto", "Seguimiento personalizado de ATS"] }
  };

  return (
    <div style={{ padding: '2rem', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd' }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#06322C' }}>Selector de Medidas de Intervención (NOM-035)</h3>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
        {[1, 2, 3].map(v => (
          <button 
            key={v} 
            onClick={() => setLevel(v)}
            style={{ 
              flexGrow: 1, 
              padding: '0.6rem', 
              borderRadius: '4px',
              backgroundColor: level === v ? 'var(--secondary)' : '#eee',
              color: level === v ? '#fff' : '#000'
            }}
          >
            Nivel {v}
          </button>
        ))}
      </div>

      <div style={{ padding: '1.5rem', borderLeft: '5px solid var(--accent)', backgroundColor: '#F0F4F4' }}>
        <h4 style={{ marginBottom: '0.5rem' }}>{data[level].name}</h4>
        <p style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 'bold' }}>Enfoque: {data[level].focus}</p>
        <ul style={{ marginTop: '1rem', fontSize: '0.85rem' }}>
          {data[level].actions.map((act, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{act}</li>)}
        </ul>
      </div>
    </div>
  );
};

export default MedidasSelector;
