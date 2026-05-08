"use client";
import { useState } from 'react';

const LiderazgoTest = () => {
  const questions = [
    { id: 1, q: "¿Proporciono retroalimentación regular y constructiva a mi equipo?", weight: 1 },
    { id: 2, q: "¿Escucho las inquietudes de mis colaboradores antes de tomar una decisión importante?", weight: 1 },
    { id: 3, q: "¿Reconozco públicamente los logros y el esfuerzo de los integrantes del equipo?", weight: 1 },
    { id: 4, q: "¿Mis instrucciones son claras y evito la ambigüedad en las tareas asignadas?", weight: 1 },
    { id: 5, q: "¿Me preocupo por el equilibrio vida-trabajo de mis colaboradores?", weight: 1 }
  ];

  const [scores, setScores] = useState({});

  const setScore = (id, val) => {
    setScores(prev => ({ ...prev, [id]: val }));
  };

  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  const finished = Object.keys(scores).length === questions.length;

  return (
    <div style={{ padding: '2rem', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd' }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#06322C' }}>Micro-Test: Autodesempeño de Liderazgo Positivo</h3>
      <div style={{ marginBottom: '2rem' }}>
        {questions.map(item => (
          <div key={item.id} style={{ marginBottom: '1.2rem' }}>
            <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>{item.q}</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {[1, 2, 3, 4, 5].map(v => (
                <button 
                  key={v} 
                  onClick={() => setScore(item.id, v)}
                  style={{ 
                    flexGrow: 1, 
                    padding: '0.4rem', 
                    borderRadius: '4px',
                    border: '1px solid var(--border)',
                    backgroundColor: scores[item.id] === v ? 'var(--accent)' : '#fff',
                    color: scores[item.id] === v ? '#fff' : '#000'
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {finished && (
        <div style={{ padding: '1.5rem', backgroundColor: '#F8F5F2', borderRadius: '8px', textAlign: 'center' }}>
          <h4 style={{ margin: 0 }}>Puntaje de Liderazgo: {total} / 25</h4>
          <p style={{ fontSize: '0.85rem', marginTop: '1rem' }}>
            {total > 20 ? "Liderazgo inspirador y saludable: Promueves un entorno favorable." : 
             total > 15 ? "Liderazgo funcional: Tienes buenas bases pero hay espacio para mejorar el apoyo social." : 
             "Riesgo de liderazgo negativo: Es prioritario capacitarte en habilidades de gestión humana."}
          </p>
        </div>
      )}
    </div>
  );
};

export default LiderazgoTest;
