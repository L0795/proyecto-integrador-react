export async function startMocking() {
  const { worker } = await import('./browser');
  await worker.start({ onUnhandledRequest: 'bypass' });
}

if (import.meta.env.DEV && (import.meta.env.VITE_USE_MSW === 'true' || import.meta.env.VITE_USE_MSW === '1')) {
  startMocking();
}
