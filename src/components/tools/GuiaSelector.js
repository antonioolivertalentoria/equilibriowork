"use client";
import { useState } from 'react';

const GuiaSelector = () => {
  const [employees, setEmployees] = useState(0);
  const [result, setResult] = useState(null);

  const check = () => {
    if (employees <= 15) {
      setResult({
        guia: "Solo Guía de Referencia I",
        obs: "Identificación de acontecimientos traumáticos severos.",
        tasks: [
          "Establecer Política de Prevención.",
          "Difundir medidas de prevención.",
          "Identificar ATS mediante cuestionario."
        ]
      });
    } else if (employees <= 50) {
      setResult({
        guia: "Guías de Referencia I y II",
        obs: "Identificación de ATS + Factores de Riesgo Psicosocial.",
        tasks: [
          "Todo lo de nivel anterior.",
          "Aplicar cuestionario de identificación y análisis de Factores de Riesgo.",
          "Llevar registros de resultados."
        ]
      });
    } else {
      setResult({
        guia: "Guías de Referencia I y III",
        obs: "ATS + Factores de Riesgo + Entorno Organizacional.",
        tasks: [
          "Todo lo de nivel anterior.",
          "Evaluar Entorno Organizacional Favorable.",
          "Implementar programas de intervención específicos."
        ]
      });
    }
  };

  return (
    <div style={{ padding: '2rem', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd' }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#06322C' }}>Verificador de Guía de Referencia Aplicable</h3>
      <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>Introduzca el número de trabajadores en su **centro de trabajo** específico:</p>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <input 
          type="number" 
          placeholder="Número de empleados" 
          onChange={(e) => setEmployees(e.target.value)} 
          style={{ flexGrow: 1, padding: '0.8rem' }}
        />
        <button onClick={check} className="btn btn-primary">Ver resultados</button>
      </div>

      {result && (
        <div style={{ padding: '1.5rem', backgroundColor: '#F0F4F4', borderRadius: '8px' }}>
          <h4 style={{ color: '#06322C', marginBottom: '0.5rem' }}>{result.guia}</h4>
          <p style={{ fontSize: '0.9rem', marginBottom: '1rem', fontWeight: 'bold' }}>{result.obs}</p>
          <ul style={{ paddingLeft: '1.2rem', fontSize: '0.85rem' }}>
            {result.tasks.map((t, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{t}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
};

export default GuiaSelector;
