
export const KEY = process.env.EXPO_PUBLIC_FIREBASE_KEY;
export const PROJECT = process.env.EXPO_PUBLIC_FIREBASE_PROJECT;

export async function request(url, options = {}) {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 15000);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });

    const raw = await response.text();
    const data = raw ? JSON.parse(raw) : {};

    if (!response.ok) {
      const error = new Error(
        data.error?.message || 'Request failed'
      );

      error.status = response.status;

      throw error;
    }

    return data;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(
        'Connection timed out. Please try again.'
      );
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

function json(method, body) {
  return {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  };
}

export async function auth(email, password, register) {
  const action = register
    ? 'signUp'
    : 'signInWithPassword';

  return request(
    `https://identitytoolkit.googleapis.com/v1/accounts:${action}?key=${KEY}`,
    json('POST', {
      email,
      password,
      returnSecureToken: true,
    })
  );
}

export function decode(document) {
  return {
    id: document.name.split('/').pop(),
    ...Object.fromEntries(
      Object.entries(document.fields || {}).map(
        ([key, value]) => [
          key,
          value.stringValue ??
            value.booleanValue ??
            '',
        ]
      )
    ),
  };
}

export function encode(object) {
  return {
    fields: Object.fromEntries(
      Object.entries(object).map(([key, value]) => [
        key,
        typeof value === 'boolean'
          ? { booleanValue: value }
          : { stringValue: String(value) },
      ])
    ),
  };
}
