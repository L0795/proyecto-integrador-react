import React, { useEffect, useState } from 'react';
import { getCustomer, updateCustomer, deleteCustomer } from './customers.api';
import { useParams, Link, useNavigate } from 'react-router-dom';

export default function CustomerDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    async function loadCustomer() {
      if (!id) return;
      setIsLoading(true);
      setError(null);
      try {
        const res = await getCustomer(id);
        setData(res);
        if (res?.data) {
          setName(res.data.name);
          setEmail(res.data.email);
        }
      } catch (err) {
        setError(err);
      } finally {
        setIsLoading(false);
      }
    }
    loadCustomer();
  }, [id]);

  async function handleSave() {
    setIsSaving(true);
    setError(null);
    try {
      await updateCustomer(id, { name, email });
      const updated = await getCustomer(id);
      setData(updated);
      if (updated?.data) {
        setName(updated.data.name);
        setEmail(updated.data.email);
      }
    } catch (err) {
      setError(err);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    setIsDeleting(true);
    setError(null);
    try {
      await deleteCustomer(id);
      nav('/customers');
    } catch (err) {
      setError(err);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="grid">
      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h2>Customer</h2>
          <Link to="/customers" className="badge">← volver</Link>
        </div>
        {isLoading ? <div className="muted">Cargando...</div> : null}
        {error ? <div className="muted">Error: {error.message}</div> : null}
        {data?.data ? (
          <div>
            <div style={{ marginTop: 8 }}>
              <input className="input" value={name} onChange={(e)=>setName(e.target.value)} />
            </div>
            <div style={{ marginTop: 8 }}>
              <input className="input" value={email} onChange={(e)=>setEmail(e.target.value)} />
            </div>
            <div style={{ marginTop: 8 }}>
              <button className="btn" onClick={handleSave} disabled={isSaving || isDeleting}>Guardar</button>
              <button className="btn" onClick={handleDelete} disabled={isSaving || isDeleting} style={{ marginLeft: 8 }}>Eliminar</button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
