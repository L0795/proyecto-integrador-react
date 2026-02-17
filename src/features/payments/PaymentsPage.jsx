import React, { useEffect, useState } from 'react';
import { listPayments, createPayment } from './payments.api';
import { Link, useSearchParams } from 'react-router-dom';

export default function PaymentsPage() {
  const [params] = useSearchParams();
  const pre = params.get('customerId') || '';
  const [customerId, setCustomerId] = useState(pre);
  const [amount, setAmount] = useState('50.00');
  const [info, setInfo] = useState(null);
  const [payments, setPayments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [createError, setCreateError] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  async function loadPayments() {
    setIsLoading(true);
    setError(null);
    try {
      const res = await listPayments();
      setPayments(res?.data || []);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadPayments();
  }, []);

  async function handleCreate() {
    setIsCreating(true);
    setCreateError(null);
    setInfo(null);
    try {
      const res = await createPayment({ customerId, amount });
      await loadPayments();
      setInfo('Payment creado. status=' + (res.data?.status || res.status));
    } catch (err) {
      setCreateError(err);
    } finally {
      setIsCreating(false);
    }
  }

  return (
    <div className="grid">
      <div className="card">
        <h2>Crear Payment</h2>
        <div>
          <input className="input" placeholder="customerId" value={customerId} onChange={(e)=>setCustomerId(e.target.value)} />
        </div>
        <div style={{ marginTop: 8 }}>
          <input className="input" placeholder="amount" value={amount} onChange={(e)=>setAmount(e.target.value)} />
        </div>
        <div style={{ marginTop: 8 }}>
          <button className="btn" onClick={handleCreate} disabled={isCreating}>Crear</button>
        </div>
        {info ? <div className="badge" style={{ marginTop: 8 }}>{info}</div> : null}
        {createError ? <pre className="code">{JSON.stringify(createError.body || createError.message, null, 2)}</pre> : null}
      </div>

      <div className="card">
        <h2>Listado de Payments</h2>
        {isLoading ? <div className="muted">Cargando...</div> : null}
        {error ? <div className="muted">Error: {error.message}</div> : null}
        <table className="table" style={{ marginTop: 8 }}>
          <thead><tr><th>Id</th><th>Customer</th><th>Amount</th><th>Status</th></tr></thead>
          <tbody>
            {payments.length > 0 ? payments.map(p=>(
              <tr key={p.id}>
                <td><Link to={`/payments/${p.id}`}>{p.id}</Link></td>
                <td className="muted">{p.customerId}</td>
                <td>{p.amount}</td>
                <td><span className="badge">{p.status}</span></td>
              </tr>
            )) : <tr><td colSpan="4" className="muted">No hay payments</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
