import { apiFetch } from '../../core/http/client';
import { v4 as uuidv4 } from 'uuid';

export function listCustomers() {
  return apiFetch('/customers', { method: 'GET' });
}

export function getCustomer(id) {
  return apiFetch(`/customers/${id}`, { method: 'GET' });
}

export function createCustomer(payload, idempotencyKey) {
  const key = idempotencyKey || uuidv4();
  return apiFetch('/customers', {
    method: 'POST',
    headers: { 'Idempotency-Key': key },
    body: JSON.stringify(payload)
  });
}

export function updateCustomer(id, payload) {
  return apiFetch(`/customers/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
}

export function deleteCustomer(id) {
  return apiFetch(`/customers/${id}`, { method: 'DELETE' });
}
