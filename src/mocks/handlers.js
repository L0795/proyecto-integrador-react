import { http, HttpResponse } from 'msw';
import { v4 as uuidv4 } from 'uuid';

const customers = [];

const payments = [];
const idem = new Map();

function now() {
  return new Date().toISOString();
}

function correlationId(request) {
  return request.headers.get('X-Correlation-Id') || uuidv4();
}

function json(data, request, status = 200, extraHeaders = {}) {
  return HttpResponse.json(data, {
    status,
    headers: {
      'X-Correlation-Id': correlationId(request),
      ...extraHeaders
    }
  });
}

function apiError(request, status, message, errorCode = 'ERROR') {
  return HttpResponse.json(
    {
      errorCode,
      message,
      correlationId: correlationId(request),
      details: {}
    },
    { status }
  );
}

export const handlers = [
  http.get('/api/customers', ({ request }) => json(customers, request)),

  http.get('/api/customers/:id', ({ params, request }) => {
    const found = customers.find((c) => c.id === params.id);
    if (!found) return apiError(request, 404, 'Customer not found', 'NOT_FOUND');
    return json(found, request);
  }),

  http.post('/api/customers', async ({ request }) => {
    const body = await request.json();
    const key = request.headers.get('Idempotency-Key') || '';

    if (!body?.name || !body?.email) {
      return apiError(request, 400, 'name and email required', 'INVALID_PAYLOAD');
    }

    if (key && idem.has(key)) {
      const existing = idem.get(key);
      if (JSON.stringify(existing.payload) !== JSON.stringify(body)) {
        return apiError(request, 409, 'Idempotency-Key reused', 'IDEMPOTENCY_CONFLICT');
      }
      return json(existing.response, request, 200);
    }

    if (customers.some((c) => c.email === body.email)) {
      return apiError(request, 409, 'Email exists', 'CONFLICT');
    }

    const id = uuidv4();
    const created = {
      id,
      name: body.name,
      email: body.email,
      createdAt: now(),
      updatedAt: now()
    };
    customers.unshift(created);
    if (key) idem.set(key, { payload: body, response: created });

    return json(created, request, 201, { Location: `/customers/${id}` });
  }),

  http.put('/api/customers/:id', async ({ params, request }) => {
    const body = await request.json();
    const idx = customers.findIndex((c) => c.id === params.id);

    if (idx === -1) return apiError(request, 404, 'Customer not found', 'NOT_FOUND');
    if (customers.some((c) => c.email === body.email && c.id !== params.id)) {
      return apiError(request, 409, 'Email exists', 'CONFLICT');
    }

    customers[idx] = {
      ...customers[idx],
      name: body.name,
      email: body.email,
      updatedAt: now()
    };
    return json(customers[idx], request);
  }),

  http.delete('/api/customers/:id', ({ params, request }) => {
    const idx = customers.findIndex((c) => c.id === params.id);
    if (idx === -1) return apiError(request, 404, 'Customer not found', 'NOT_FOUND');
    customers.splice(idx, 1);

    return new HttpResponse(null, {
      status: 204,
      headers: { 'X-Correlation-Id': correlationId(request) }
    });
  }),

  http.get('/api/payments', ({ request }) => json(payments, request)),

  http.post('/api/payments', async ({ request }) => {
    const body = await request.json();
    if (!body?.customerId || !body?.amount) {
      return apiError(request, 400, 'customerId and amount required', 'INVALID_PAYLOAD');
    }

    const rec = {
      id: uuidv4(),
      customerId: body.customerId,
      amount: body.amount,
      status: 1,
      createdAt: now()
    };
    payments.unshift(rec);

    return json(rec, request, 201, {
      Location: `/customers/${rec.customerId}/recharges/${rec.id}`
    });
  }),

  http.get('/api/payments/:paymentId', ({ params, request }) => {
    const found = payments.find((p) => p.id === params.paymentId);
    if (!found) return apiError(request, 404, 'Payment not found', 'NOT_FOUND');
    return json(found, request);
  })
];
