export default function Banner({ siteLang }){
  const isAr = siteLang === 'ar';
  return (
    <div className="bg-blue-100 p-6 text-center rounded-lg my-6">
      <h2 className="text-2xl font-bold">{isAr ? 'مرحبا بكم في متجر عمار' : 'Welcome to Ammar Store'}</h2>
      <p className="mt-2">{isAr ? 'أفضل الملابس بجودة وسعر مناسب' : 'Best clothes with great price'}</p>
    </div>
  )
}
