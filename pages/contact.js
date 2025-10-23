import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Contact({ siteLang, setSiteLang }){
  const isAr = siteLang === 'ar';
  return (
    <div className="min-h-screen flex flex-col">
      <Head><title>{isAr ? 'تواصل معنا' : 'Contact'}</title></Head>
      <Header siteLang={siteLang} setSiteLang={setSiteLang} />
      <main className="flex-1 container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold mb-6">{isAr ? 'تواصل معنا' : 'Contact Us'}</h1>
        <p>{isAr ? 'واتساب' : 'WhatsApp'}: +20 123 456 789</p>
        <p>Facebook: <a className="underline" href="https://www.facebook.com/AmmarTanta17" target="_blank" rel="noreferrer">AmmarTanta17</a></p>
        <p>{isAr ? 'العنوان' : 'Address'}: Tanta, Gharbia, Egypt</p>
      </main>
      <Footer siteLang={siteLang} />
    </div>
  )
}
