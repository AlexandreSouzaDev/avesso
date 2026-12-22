const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

/** Sem endereço configurado, o site roda como demonstração e nada sai do navegador. */
export const isDemo = !endpoint;

export async function sendContact(contact) {
  if (isDemo) return;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(contact),
  });
  if (!response.ok) throw new Error(`Falha no envio: ${response.status}`);
}
