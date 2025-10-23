import { useEffect, useState } from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { getCart, removeFromCart, clearCart } from '../utils/cart';
import Link from 'next/link';

export default function Cart({ siteLang, setSiteLang }){
  const [cartItems, setCartItems] = useState([]);
  const isAr = siteLang === 'ar';

  useEffect(()=> setCartItems(getCart()), []);

  const handleRemove = (id) => { removeFromCart(id); setCartItems(getCart()); };
  const handleClear = () => { clearCart(); setCartItems([]); };
  const total = cartItems.reduce((s,i) => s + i.price * i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Head><title>{isAr ? 'عربة التسوق' : 'Cart'}</title></Head>
      <Header siteLang={siteLang} setSiteLang={setSiteLang} />
      <main className="flex-1 container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold mb-6">{isAr ? 'سلة التسوق' : 'Your Cart'}</h1>
        {cartItems.length === 0 ? (
          <p>{isAr ? 'السلة فارغة' : 'Your cart is empty'}. <Link href="/products" className="text-blue-700 underline">{isAr ? 'تسوق الآن' : 'Shop now'}</Link></p>
        ) : (
          <div className="space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between items-center border p-4 rounded">
                <div>
                  <h2 className="font-bold">{isAr ? item.name_ar : item.name_en}</h2>
                  <p>{isAr ? 'السعر' : 'Price'}: EGP {item.price}</p>
                  <p>{isAr ? 'الكمية' : 'Quantity'}: {item.quantity}</p>
                </div>
                <button onClick={() => handleRemove(item.id)} className="bg-red-600 text-white px-4 py-2 rounded">{isAr ? 'إزالة' : 'Remove'}</button>
              </div>
            ))}
            <p className="text-xl font-bold">{isAr ? 'المجموع' : 'Total'}: EGP {total}</p>
            <div className="flex gap-4">
              <button onClick={handleClear} className="bg-gray-600 text-white px-4 py-2 rounded">{isAr ? 'تفريغ السلة' : 'Clear Cart'}</button>
              <Link href="/checkout" className="bg-blue-700 text-white px-4 py-2 rounded">{isAr ? 'اتمام الطلب' : 'Proceed to Checkout'}</Link>
            </div>
          </div>
        )}
      </main>
      <Footer siteLang={siteLang} />
    </div>
  )
}
