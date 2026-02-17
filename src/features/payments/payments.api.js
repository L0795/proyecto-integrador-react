import { apiFetch } from '../../core/http/client';

export function listPayments() {
  return apiFetch('/payments', { method: 'GET' });
}

export function getPayment(id) {
  return apiFetch(`/payments/${id}`, { method: 'GET' });
}

export function createPayment(payload) {
  return apiFetch('/payments', { method: 'POST', body: JSON.stringify(payload) });
}
