'use client';
import Link from 'next/link';
import { useCart } from './useCart';
export default function CartLink() {
  const { count } = useCart();
  return <Link href="/checkout" className="x-cartlink">Cart{count > 0 && <span>{count}</span>}</Link>;
}
