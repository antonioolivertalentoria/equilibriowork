"use client";
import { useState } from 'react';

const PoliticaGen = () => {
  const [empresa, setEmpresa] = useState("");
  const [preview, setPreview] = useState(false);

  return (
    <div style={{ padding: '2rem', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd' }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#06322C' }}>Generador de Estructura: Política de Prevención</h3>
      <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>Introduzca el nombre legal de su razón social para previsualizar la estructura básica obligatoria:</p>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <input 
          type="text" 
          placeholder="Nombre de la Empresa" 
          onChange={(e) => setEmpresa(e.target.value)} 
          style={{ flexGrow: 1, padding: '0.8rem' }}
        />
        <button onClick={() => setPreview(true)} className="btn btn-primary">Generar Borrador</button>
      </div>

      {preview && empresa && (
        <div style={{ 
          padding: '2rem', 
          backgroundColor: '#F8F5F2', 
          fontSize: '0.85rem', 
          lineHeight: '1.6', 
          maxHeight: '400px', 
          overflowY: 'auto',
          border: '1px solid #CCC' 
        }}>
          <h4 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>POLÍTICA DE PREVENCIÓN DE RIESGOS PSICOSOCIALES</h4>
          <p>En <strong>{empresa}</strong>, nos comprometemos a establecer y mantener un entorno organizacional favorable...</p>
          <p style={{ marginTop: '1rem' }}><strong>1. Compromiso:</strong> Prevención de los factores de riesgo psicosocial; prevención de la violencia laboral, y la promoción de un entorno organizacional favorable.</p>
          <p style={{ marginTop: '1rem' }}><strong>2. Medidas de Acción:</strong></p>
          <ul>
            <li>Cero tolerancia a actos de violencia laboral.</li>
            <li>Promoción de la participación de los trabajadores en la identificación de riesgos.</li>
            <li>Difusión de la información sobre esta política a todo el personal.</li>
          </ul>
          <p style={{ marginTop: '1rem' }}><strong>3. Mecanismos de Queja:</strong> Disponibilidad de canales para la denuncia de actos de hostigamiento y acoso.</p>
          <div style={{ marginTop: '2rem', borderTop: '1px solid #000', width: '200px', margin: '2rem auto 0', textAlign: 'center' }}>
            Representante Legal de {empresa}
          </div>
        </div>
      )}
    </div>
  );
};

export default PoliticaGen;
