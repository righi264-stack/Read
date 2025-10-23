export default function Footer({ siteLang }) {
  const isAr = siteLang === 'ar';
  return (
    <footer className="bg-gray-800 text-white p-6 mt-8">
      <div className="container mx-auto text-center">
        <p>{isAr ? '© 2025 عمار للأزياء' : '© 2025 Ammar Store'}</p>
        <p>{isAr ? 'اتصل واتساب: +20 123 456 789' : 'WhatsApp: +20 123 456 789'}</p>
        <p><a className="underline" href="https://www.facebook.com/AmmarTanta17" target="_blank" rel="noreferrer">Facebook</a></p>
      </div>
    </footer>
  )
}
