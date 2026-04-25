export default function Home() {
  return (
    <main>

      {/* Header */}
      <header className="flex justify-between p-5 bg-gray-800 text-white">
        <h1>Shop</h1>
        <button>Cart</button>
      </header>

      {/* Products */}
      <section className="grid grid-cols-3 gap-6 p-10">
        {[1,2,3].map(i => (
          <div key={i} className="border p-4 rounded shadow">
            <img src="/img1.jpg" className="w-full h-40 object-cover"/>
            <h2 className="mt-2">Product {i}</h2>
            <button className="mt-2 bg-green-500 text-white px-3 py-1">
              Buy
            </button>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="p-5 bg-gray-800 text-white text-center">
        Store Footer
      </footer>

    </main>
  );
}