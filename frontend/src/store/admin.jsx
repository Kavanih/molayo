import React, { createContext, useContext, useMemo, useState } from 'react';
import { readJson, writeJson, remove } from '../lib/storage.js';

const KEY = 'molayo_admin_v1';

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const initial = readJson(KEY, { token: null });
  const [token, setToken] = useState(initial.token);

  const value = useMemo(() => {
    return {
      token,
      isAuthed: Boolean(token),
      setToken: (t) => {
        setToken(t);
        writeJson(KEY, { token: t });
      },
      logout: () => {
        setToken(null);
        remove(KEY);
      }
    };
  }, [token]);

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('AdminProvider missing');
  return ctx;
}
