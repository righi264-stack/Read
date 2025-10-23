import Link from 'next/link';

export default function Header({ siteLang, setSiteLang }) {
  const isAr = siteLang === 'ar';
  return (
    <header className="bg-blue-700 text-white p-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="Ammar" className="h-10 w-10 object-cover rounded"/>
          <h1 className="text-xl font-bold">{isAr ? 'عمار للأزياء' : 'Ammar Store'}</h1>
        </div>
        <nav className="flex items-center gap-4">
          <Link href="/">{isAr ? 'الرئيسية' : 'Home'}</Link>
          <Link href="/products">{isAr ? 'المنتجات' : 'Products'}</Link>
          <Link href="/cart">{isAr ? 'عربة التسوق' : 'Cart'}</Link>
          <Link href="/contact">{isAr ? 'تواصل' : 'Contact'}</Link>
          <button onClick={() => setSiteLang(isAr ? 'en' : 'ar')} className="ml-4 bg-white text-blue-700 px-3 py-1 rounded">
            {isAr ? 'EN' : 'ع'}
          </button>
        </nav>
      </div>
    </header>
  )
}
