"use client";
import { useState } from 'react';

const InspeccionCheck = () => {
  const items = [
    { id: 1, text: "Política de prevención de riesgos psicosociales (PPRP) firmada por dirección." },
    { id: 2, text: "Evidencia de difusión de la PPRP a todos los trabajadores." },
    { id: 3, text: "Resultados de la identificación y análisis de Factores de Riesgo (Guías II o III)." },
    { id: 4, text: "Informe de resultados disponible para consulta del personal." },
    { id: 5, text: "Programa para la prevención de factores de riesgo psicosocial." },
    { id: 6, text: "Registros de adopción de medidas de control y preventivas." },
    { id: 7, text: "Evidencia de canalización de trabajadores sujetos a ATS." },
    { id: 8, text: "Registros de exámenes médicos o evaluaciones psicológicas si aplica." },
    { id: 9, text: "Evidencia de mecanismos para la captación de quejas." },
    { id: 10, text: "Actas de la comisión de seguridad e higiene relacionadas con la NOM-035." }
  ];

  const [checked, setChecked] = useState({});

  const toggle = (id) => {
    setChecked(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const score = Object.values(checked).filter(v => v).length;

  return (
    <div style={{ padding: '2rem', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd' }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#06322C' }}>Auto-Diagnóstico: Checklist de Inspección STPS</h3>
      <div style={{ marginBottom: '2rem' }}>
        {items.map(item => (
          <label key={item.id} style={{ display: 'flex', gap: '1rem', padding: '0.8rem', borderBottom: '1px solid #eee', cursor: 'pointer', fontSize: '0.9rem' }}>
            <input type="checkbox" checked={!!checked[item.id]} onChange={() => toggle(item.id)} />
            {item.text}
          </label>
        ))}
      </div>

      <div style={{ padding: '1.5rem', backgroundColor: score === 10 ? '#E6F4EA' : '#FFF4E5', borderRadius: '8px', textAlign: 'center' }}>
        <h4 style={{ margin: 0 }}>Nivel de Cumplimiento: {score * 10}%</h4>
        <progress value={score} max={10} style={{ width: '100%', height: '10px', marginTop: '1rem' }}></progress>
        <p style={{ fontSize: '0.8rem', marginTop: '1rem', color: '#666' }}>
          {score < 6 ? "Urgente: Requiere implementación de procesos críticos." : 
           score < 10 ? "En progreso: Faltan evidencias documentales para una inspección." : 
           "Excelente: Cumplimiento documental robusto."}
        </p>
      </div>
    </div>
  );
};

export default InspeccionCheck;
