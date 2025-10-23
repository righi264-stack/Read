import { useRouter } from 'next/router';
import Head from 'next/head';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import products from '../../data/products.json';
import { addToCart } from '../../utils/cart';

export default function ProductPage({ siteLang, setSiteLang }) {
  const router = useRouter();
  const { id } = router.query;
  const product = products.find(p => String(p.id) === String(id));
  const isAr = siteLang === 'ar';

  if (!product) return <p className="text-center mt-10">{isAr ? 'المنتج غير موجود' : 'Product not found'}</p>;

  return (
    <div className="min-h-screen flex flex-col">
      <Head><title>{isAr ? product.name_ar : product.name_en} - Ammar</title></Head>
      <Header siteLang={siteLang} setSiteLang={setSiteLang} />
      <main className="flex-1 container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row gap-6">
          <img src={product.image} alt={isAr ? product.name_ar : product.name_en} className="w-full md:w-1/2 h-auto object-cover rounded"/>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-4">{isAr ? product.name_ar : product.name_en}</h1>
            <p className="text-blue-700 font-semibold text-xl mb-4">EGP {product.price}</p>
            <p className="mb-4">{isAr ? product.description_ar : product.description_en}</p>
            <button onClick={() => addToCart(product)} className="bg-blue-700 text-white px-6 py-3 rounded">{isAr ? 'أضف للسلة' : 'Add to Cart'}</button>
          </div>
        </div>
      </main>
      <Footer siteLang={siteLang} />
    </div>
  )
}
