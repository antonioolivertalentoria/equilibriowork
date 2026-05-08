"use client";
import { useState } from 'react';

const RotacionCalc = () => {
  const [salario, setSalario] = useState(15000);
  const [clima, setClima] = useState(0.2); // 20% cost of salary
  const [reclutamiento, setReclutamiento] = useState(5000);
  const [seleccion, setSeleccion] = useState(3000);
  const [capacitacion, setCapacitacion] = useState(4000);
  const [result, setResult] = useState(null);

  const calculate = () => {
    // Hidden costs estimation (3 months of lost productivity)
    const productividadPerdida = salario * 3 * 0.5; 
    const total = Number(reclutamiento) + Number(seleccion) + Number(capacitacion) + productividadPerdida;
    setResult(total.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' }));
  };

  return (
    <div style={{ padding: '2rem', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd' }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#06322C' }}>Calculadora Estratégica de Costo de Rotación</h3>
      <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold' }}>Salario Mensual Bruto (Promedio)</label>
          <input type="number" value={salario} onChange={(e) => setSalario(e.target.value)} style={{ width: '100%', padding: '0.5rem' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold' }}>Gastos de Reclutamiento (Anuncios, bolsas)</label>
          <input type="number" value={reclutamiento} onChange={(e) => setReclutamiento(e.target.value)} style={{ width: '100%', padding: '0.5rem' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold' }}>Gastos de Selección (Evaluaciones, tiempo RH)</label>
          <input type="number" value={seleccion} onChange={(e) => setSeleccion(e.target.value)} style={{ width: '100%', padding: '0.5rem' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold' }}>Costo de Capacitación e Inducción</label>
          <input type="number" value={capacitacion} onChange={(e) => setCapacitacion(e.target.value)} style={{ width: '100%', padding: '0.5rem' }} />
        </div>
      </div>
      <button onClick={calculate} className="btn btn-primary" style={{ width: '100%' }}>Calcular Costo por Baja</button>
      
      {result && (
        <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#F8F5F2', borderLeft: '5px solid #691C32', textAlign: 'center' }}>
          <p style={{ fontSize: '0.9rem', color: '#666' }}>El costo estimado por cada colaborador que abandona su puesto es de:</p>
          <h4 style={{ fontSize: '2rem', color: '#691C32', margin: '0.5rem 0' }}>{result}</h4>
          <p style={{ fontSize: '0.75rem', opacity: 0.7 }}>*Incluye estimación de 50% de baja productividad durante los primeros 3 meses de curva de aprendizaje.</p>
        </div>
      )}
    </div>
  );
};

export default RotacionCalc;
