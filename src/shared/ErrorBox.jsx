import React from 'react';
export default function ErrorBox({ error }) {
  if (!error) return null;
  return (
    <div className="card" style={{ borderColor: '#fecaca' }}>
      <div style={{ color: '#b91c1c', fontWeight: 700 }}>Error</div>
      <div className="muted">{error.message}</div>
      {error.body ? <pre className="code">{JSON.stringify(error.body, null, 2)}</pre> : null}
      {error.correlationId ? <div className="muted">correlationId: {error.correlationId}</div> : null}
    </div>
  );
}
