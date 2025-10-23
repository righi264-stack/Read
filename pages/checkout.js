import { useEffect, useState } from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { getCart, clearCart } from '../utils/cart';

export default function Checkout({ siteLang, setSiteLang }){
  const [cartItems, setCartItems] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({ name:'', phone:'', address:'' });
  const isAr = siteLang === 'ar';

  useEffect(()=> setCartItems(getCart()), []);

  const handleInput = (e) => { setCustomerInfo({...customerInfo, [e.target.name]: e.target.value}) };

  const handleSubmit = () => {
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) { alert(isAr ? 'اكمل البيانات' : 'Please fill all fields'); return; }
    // Here we would send order to backend or email. For now we log it.
    console.log('Order', {customerInfo, cartItems});
    clearCart(); setCartItems([]); setSubmitted(true);
  };

  const total = cartItems.reduce((s,i)=> s + i.price * i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Head><title>{isAr ? 'اكمال الطلب' : 'Checkout'}</title></Head>
      <Header siteLang={siteLang} setSiteLang={setSiteLang} />
      <main className="flex-1 container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold mb-6">{isAr ? 'الدفع عند الاستلام' : 'Cash on Delivery'}</h1>
        {submitted ? <p>{isAr ? `شكراً ${customerInfo.name}، تم استلام طلبك` : `Thank you ${customerInfo.name}, your order was received`}</p> :
        cartItems.length === 0 ? <p>{isAr ? 'السلة فارغة' : 'Your cart is empty'}</p> :
        <div className="space-y-6">
          <div className="border p-4 rounded">
            <h2 className="text-xl font-bold mb-4">{isAr ? 'ملخص الطلب' : 'Order Summary'}</h2>
            {cartItems.map(item => <div key={item.id} className="flex justify-between mb-2"><span>{isAr ? item.name_ar : item.name_en} x {item.quantity}</span><span>EGP {item.price * item.quantity}</span></div>)}
            <p className="text-lg font-bold mt-4">{isAr ? 'المجموع' : 'Total'}: EGP {total}</p>
          </div>
          <div className="border p-4 rounded">
            <h2 className="text-xl font-bold mb-4">{isAr ? 'معلومات العميل' : 'Your Information'}</h2>
            <div className="flex flex-col gap-4">
              <input name="name" placeholder={isAr ? 'الاسم الكامل' : 'Full Name'} value={customerInfo.name} onChange={handleInput} className="border p-2 rounded w-full" />
              <input name="phone" placeholder={isAr ? 'رقم الهاتف' : 'Phone Number'} value={customerInfo.phone} onChange={handleInput} className="border p-2 rounded w-full" />
              <input name="address" placeholder={isAr ? 'عنوان التوصيل' : 'Delivery Address'} value={customerInfo.address} onChange={handleInput} className="border p-2 rounded w-full" />
            </div>
            <button onClick={handleSubmit} className="mt-4 bg-green-700 text-white px-6 py-3 rounded">{isAr ? 'ارسال الطلب' : 'Submit Order'}</button>
          </div>
        </div>}
      </main>
      <Footer siteLang={siteLang} />
    </div>
  )
}
