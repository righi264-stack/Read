import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import products from '../data/products.json';

export default function Products({ siteLang, setSiteLang }){
  const isAr = siteLang === 'ar';
  return (
    <div className="min-h-screen flex flex-col">
      <Head><title>{isAr ? 'المنتجات' : 'Products'}</title></Head>
      <Header siteLang={siteLang} setSiteLang={setSiteLang} />
      <main className="flex-1 container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold mb-6">{isAr ? 'منتجاتنا' : 'Our Products'}</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map(p => <ProductCard key={p.id} product={p} siteLang={siteLang} />)}
        </div>
      </main>
      <Footer siteLang={siteLang} />
    </div>
  )
}
