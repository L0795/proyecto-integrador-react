import React, { useEffect, useState } from 'react';
import { listCustomers, createCustomer, deleteCustomer } from './customers.api';
import { Link } from 'react-router-dom';

export default function CustomersPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [info, setInfo] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [createError, setCreateError] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  async function loadCustomers() {
    setIsLoading(true);
    setError(null);
    try {
      const res = await listCustomers();
      setCustomers(res.data || []);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadCustomers();
  }, []);

  async function handleCreate() {
    setIsCreating(true);
    setCreateError(null);
    setInfo(null);
    try {
      const res = await createCustomer({ name, email });
      await loadCustomers();
      setName('');
      setEmail('');
      if (res.status === 201) setInfo('Cliente creado (201)');
      else if (res.status === 200) setInfo('Replay idempotente (200)');
      else if (res.status === 202) setInfo('PENDING (202)');
      else setInfo('OK');
    } catch (err) {
      setCreateError(err);
    } finally {
      setIsCreating(false);
    }
  }

  async function handleDelete(id) {
    setDeletingId(id);
    setError(null);
    try {
      await deleteCustomer(id);
      await loadCustomers();
    } catch (err) {
      setError(err);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="grid">
      <div className="card">
        <h2>Crear Customer</h2>
        <div className="stack">
          <div style={{ marginTop: 8 }}>
            <input className="input" placeholder="Nombre" value={name} onChange={(e)=>setName(e.target.value)} />
          </div>
          <div style={{ marginTop: 8 }}>
            <input className="input" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          </div>
          <div style={{ marginTop: 8 }}>
            <button className="btn" onClick={handleCreate} disabled={isCreating}>Crear</button>
          </div>
          {info ? <div className="badge" style={{ marginTop: 8 }}>{info}</div> : null}
          {createError ? <pre className="code">{JSON.stringify(createError.body || createError.message, null, 2)}</pre> : null}
        </div>
      </div>

      <div className="card">
        <h2>Listado de Customers</h2>
        {isLoading ? <div className="muted">Cargando...</div> : null}
        {error ? <div className="muted">Error: {error.message}</div> : null}
        <table className="table" style={{ marginTop: 8 }}>
          <thead><tr><th>Nombre</th><th>Email</th><th>Acciones</th></tr></thead>
          <tbody>
            {customers.length > 0 ? customers.map(c => (
              <tr key={c.id}>
                <td><Link to={`/customers/${c.id}`}>{c.name}</Link></td>
                <td>{c.email}</td>
                <td>
                  <button className="btn" onClick={()=>handleDelete(c.id)} disabled={deletingId === c.id}>Borrar</button>
                </td>
              </tr>
            )) : <tr><td colSpan="3" className="muted">No hay customers</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
