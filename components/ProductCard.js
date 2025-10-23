import Link from 'next/link';
import { addToCart } from '../utils/cart';

export default function ProductCard({ product, siteLang }){
  const isAr = siteLang === 'ar';
  const title = isAr ? product.name_ar : product.name_en;
  return (
    <div className="border rounded-lg p-4 flex flex-col items-center">
      <img src={product.image} alt={title} className="w-full h-48 object-cover mb-2" />
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-blue-700 font-semibold">EGP {product.price}</p>
      <div className="mt-2 flex gap-2">
        <button onClick={() => addToCart(product)} className="bg-blue-700 text-white px-4 py-2 rounded">{isAr ? 'أضف للسلة' : 'Add to Cart'}</button>
        <Link href={`/product/${product.id}`} className="bg-gray-200 px-4 py-2 rounded">{isAr ? 'عرض' : 'View'}</Link>
      </div>
    </div>
  )
}
