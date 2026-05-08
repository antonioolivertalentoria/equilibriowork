"use client";
import { useState } from 'react';

const JornadaCalc = () => {
  const [horasSemana, setHorasSemana] = useState(48);
  const [horasExtra, setHorasExtra] = useState(0);

  const isLegal = horasSemana <= 48 && horasExtra <= 9;

  return (
    <div style={{ padding: '2rem', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd' }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#06322C' }}>Evaluador de Límites de Jornada Laboral (LFT)</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold' }}>Horas Ordinarias / Semana</label>
          <input type="number" value={horasSemana} onChange={(e) => setHorasSemana(e.target.value)} style={{ width: '100%', padding: '0.5rem' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold' }}>Horas Extra / Semana</label>
          <input type="number" value={horasExtra} onChange={(e) => setHorasExtra(e.target.value)} style={{ width: '100%', padding: '0.5rem' }} />
        </div>
      </div>

      <div style={{ 
        padding: '1.5rem', 
        borderRadius: '8px', 
        backgroundColor: isLegal ? '#E6F4EA' : '#FCE8E6',
        borderLeft: `5px solid ${isLegal ? '#34A853' : '#EA4335'}`
      }}>
        <h4 style={{ color: isLegal ? '#1E4620' : '#C5221F', margin: 0 }}>
          {isLegal ? "Estatus: Dentro de límites legales" : "Alerta: Posible riesgo de incumplimiento"}
        </h4>
        <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
          La Ley Federal del Trabajo establece un máximo de 48 horas semanales diurnas. 
          Las horas extra no deben exceder 3 horas diarias ni 3 veces por semana para mantenerse dentro del marco regular.
        </p>
      </div>
    </div>
  );
};

export default JornadaCalc;
