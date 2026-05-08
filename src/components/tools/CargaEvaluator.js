"use client";
import { useState } from 'react';

const CargaEvaluator = () => {
  const [tasks, setTasks] = useState(5);
  const [complexity, setComplexity] = useState(3);
  const [time, setTime] = useState(8);

  const risk = (tasks * complexity) / time;

  return (
    <div style={{ padding: '2rem', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd' }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#06322C' }}>Evaluador de Densidad de Carga de Trabajo</h3>
      <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold' }}>Número de tareas críticas por jornada</label>
          <input type="range" min="1" max="20" value={tasks} onChange={(e) => setTasks(e.target.value)} style={{ width: '100%' }} />
          <span style={{ fontSize: '0.8rem' }}>{tasks} tareas</span>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold' }}>Nivel de complejidad promedio (1-5)</label>
          <input type="range" min="1" max="5" value={complexity} onChange={(e) => setComplexity(e.target.value)} style={{ width: '100%' }} />
          <span style={{ fontSize: '0.8rem' }}>Nivel {complexity}</span>
        </div>
      </div>

      <div style={{ padding: '1.5rem', borderRadius: '8px', backgroundColor: risk > 5 ? '#FCE8E6' : '#E6F4EA', textAlign: 'center' }}>
        <h4 style={{ margin: 0 }}>Índice de saturación: {risk.toFixed(1)}</h4>
        <p style={{ fontSize: '0.85rem', marginTop: '1rem' }}>
          {risk > 7 ? "Riesgo crítico de saturación: Las exigencias superan la capacidad operativa normal." : 
           risk > 4 ? "Carga moderada/alta: Monitorear señales de fatiga y agotamiento." : 
           "Carga balanceada: El volumen de trabajo es gestionable dentro de la jornada."}
        </p>
      </div>
    </div>
  );
};

export default CargaEvaluator;
