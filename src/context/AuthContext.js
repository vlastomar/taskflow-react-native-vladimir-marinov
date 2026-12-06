
import React, {
  useState,
  useEffect,
  useCallback,
  createContext,
} from 'react';

import * as SecureStore from 'expo-secure-store';

import {
  KEY,
  PROJECT,
  request,
} from '../services/firebase';

export const C = createContext();

const SESSION_KEY = 'session';

function withTimeout(promise, milliseconds = 10000) {
  let timer;

  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timer = setTimeout(() => {
        reject(new Error('Operation timed out'));
      }, milliseconds);
    }),
  ]).finally(() => clearTimeout(timer));
}

async function refreshSession(session) {
  if (!session?.refreshToken) {
    throw new Error('Invalid session');
  }

  const response = await request(
    `https://securetoken.googleapis.com/v1/token?key=${KEY}`,
    {
      method: 'POST',
      headers: {
        'Content-Type':
          'application/x-www-form-urlencoded',
      },
      body:
        'grant_type=refresh_token&refresh_token=' +
        encodeURIComponent(session.refreshToken),
    }
  );

  return {
    ...session,
    idToken: response.id_token,
    refreshToken: response.refresh_token,
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  const save = useCallback(async (session) => {
    await SecureStore.setItemAsync(
      SESSION_KEY,
      JSON.stringify(session)
    );

    setUser(session);
  }, []);

  const logout = useCallback(async () => {
    await SecureStore.deleteItemAsync(
      SESSION_KEY
    );

    setUser(null);
  }, []);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      console.log('[TaskFlow] Starting application');

      try {
        const raw = await withTimeout(
          SecureStore.getItemAsync(SESSION_KEY),
          5000
        );

        if (!active) return;

        if (!raw) {
          console.log('[TaskFlow] No saved session');
          return;
        }

        console.log('[TaskFlow] Saved session found');

        const oldSession = JSON.parse(raw);

        const session = await withTimeout(
          refreshSession(oldSession),
          10000
        );

        if (!active) return;

        await withTimeout(
          SecureStore.setItemAsync(
            SESSION_KEY,
            JSON.stringify(session)
          ),
          5000
        );

        if (active) {
          setUser(session);

          console.log(
            '[TaskFlow] Session restored'
          );
        }
      } catch (error) {
        console.log(
          '[TaskFlow] Session restoration failed:',
          error.message
        );

        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setReady(true);

          console.log(
            '[TaskFlow] Application ready'
          );
        }
      }
    }

    restoreSession();

    return () => {
      active = false;
    };
  }, []);

  const api = useCallback(
    async (path, method = 'GET', body) => {
      if (!user?.localId || !user?.idToken) {
        throw new Error('Please sign in');
      }

      const url =
        `https://firestore.googleapis.com/v1/projects/${PROJECT}` +
        `/databases/(default)/documents/users/${user.localId}/tasks${path}`;

      let token = user.idToken;

      const options = () => ({
        method,
        headers: {
          Authorization: 'Bearer ' + token,
          'Content-Type': 'application/json',
        },
        ...(body
          ? { body: JSON.stringify(body) }
          : {}),
      });

      try {
        return await request(url, options());
      } catch (error) {
        const expired =
          error.status === 401 ||
          /UNAUTHENTICATED|credential|token/i.test(
            error.message
          );

        if (!expired) {
          throw error;
        }

        const session = await refreshSession(user);

        token = session.idToken;

        await save(session);

        return request(url, options());
      }
    },
    [user, save]
  );

  return (
    <C.Provider
      value={{
        user,
        save,
        logout,
        api,
        ready,
      }}
    >
      {children}
    </C.Provider>
  );
}
