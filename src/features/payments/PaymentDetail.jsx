import React, { useEffect, useState } from 'react';
import { getPayment } from './payments.api';
import { useParams, Link } from 'react-router-dom';

export default function PaymentDetail() {
  const { paymentId } = useParams();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadPayment() {
      if (!paymentId) return;
      setIsLoading(true);
      setError(null);
      try {
        const res = await getPayment(paymentId);
        setData(res);
      } catch (err) {
        setError(err);
      } finally {
        setIsLoading(false);
      }
    }
    loadPayment();
  }, [paymentId]);

  return (
    <div className="grid">
      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h2>Payment</h2>
          <Link to="/payments" className="badge">← volver</Link>
        </div>
        {isLoading ? <div className="muted">Cargando...</div> : null}
        {error ? <div className="muted">Error: {error.message}</div> : null}
        {data?.data ? (
          <div>
            <div className="badge">id: {data.data.id}</div>
            <div className="badge">customerId: {data.data.customerId}</div>
            <div className="badge">amount: {data.data.amount}</div>
            <div className="badge">status: {data.data.status}</div>
            <pre className="code">{JSON.stringify(data.data, null, 2)}</pre>
          </div>
        ) : null}
      </div>
      <div className="card">
        <h3>Contrato</h3>
        <p className="muted">GET /payments/{'{paymentId}'}</p>
      </div>
    </div>
  );
}
