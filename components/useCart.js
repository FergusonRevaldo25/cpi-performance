'use client';
import { useEffect, useState } from 'react';
const KEY = 'cpi-cart';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
const save = (n) => { localStorage.setItem(KEY, JSON.stringify(n)); window.dispatchEvent(new Event('cpi-cart')); };
export const zar = (n) => 'R ' + Math.round(n).toLocaleString('en-ZA');

export function useCart() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const sync = () => setItems(read());
    sync();
    window.addEventListener('cpi-cart', sync);
    return () => window.removeEventListener('cpi-cart', sync);
  }, []);
  const add = (p) => {
    const c = read(); const f = c.find((i) => i.id === p.id);
    if (f) f.qty++; else c.push({ id: p.id, name: p.name, price: p.price, qty: 1 });
    save(c);
  };
  const setQty = (id, q) => save(q < 1 ? read().filter((i) => i.id !== id) : read().map((i) => (i.id === id ? { ...i, qty: q } : i)));
  const remove = (id) => save(read().filter((i) => i.id !== id));
  const clear = () => save([]);
  return {
    items, add, remove, setQty, clear,
    total: items.reduce((s, i) => s + i.price * i.qty, 0),
    count: items.reduce((s, i) => s + i.qty, 0),
  };
}
