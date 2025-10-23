import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Banner from '../components/Banner';
import ProductCard from '../components/ProductCard';
import products from '../data/products.json';

export default function Home({ siteLang, setSiteLang }) {
  const isAr = siteLang === 'ar';
  const featured = products.slice(0,3);
  return (
    <div className="min-h-screen flex flex-col">
      <Head><title>{isAr ? 'عمار للأزياء' : 'Ammar Store'}</title></Head>
      <Header siteLang={siteLang} setSiteLang={setSiteLang} />
      <main className="flex-1 container mx-auto px-4">
        <Banner siteLang={siteLang} />
        <h2 className="text-2xl font-bold my-6">{isAr ? 'منتجات مميزة' : 'Featured Products'}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featured.map(p=> <ProductCard key={p.id} product={p} siteLang={siteLang} />)}
        </div>
      </main>
      <Footer siteLang={siteLang} />
    </div>
  )
}
