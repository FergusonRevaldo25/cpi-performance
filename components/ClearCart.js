'use client';
import { useEffect } from 'react';
import { useCart } from './useCart';
export default function ClearCart() { const { clear } = useCart(); useEffect(() => { clear(); }, []); return null; }
