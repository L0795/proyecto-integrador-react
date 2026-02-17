import React, { useState } from 'react';
import { useAuth } from '../../core/auth/AuthContext';
import { getCorrelationId } from '../../core/http/client';

export default function Settings() {
  const { token, setToken } = useAuth();
  const [localToken, setLocalToken] = useState(token || '');
  const [corr, setCorr] = useState(getCorrelationId());

  return (
    <div className="grid">
      <div className="card">
        <h2>Settings</h2>
        <p className="muted">Configura token y correlationId</p>
        <div>
          <div style={{ marginBottom: 8 }}>
            <label className="muted">Token (para pruebas)</label>
            <textarea className="input" value={localToken} onChange={(e)=>setLocalToken(e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn" onClick={() => setToken(localToken)}>Guardar token</button>
            <button className="btn" onClick={() => { setToken(null); setLocalToken(''); }}>Borrar</button>
          </div>
          <div style={{ marginTop: 12 }}>
            <label className="muted">X-Correlation-Id actual</label>
            <input className="input" value={corr} onChange={(e)=>setCorr(e.target.value)} />
          </div>
        </div>
      </div>
      <div className="card">
        <h3>Notas</h3>
        <p className="muted">Para usar backend real: asegúrate de tener la API en http://localhost:8080 y proxy /api activo.</p>
      </div>
    </div>
  );
}
