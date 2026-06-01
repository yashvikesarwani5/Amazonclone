import { ShoppingCart, Search, Menu } from "lucide-react";

const products = [
  {
    id: 1,
    title: "Apple iPhone 15 Pro",
    price: "₹1,34,900",
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500",
  },
  {
    id: 2,
    title: "Sony Headphones",
    price: "₹24,999",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
  {
    id: 3,
    title: "Gaming Laptop",
    price: "₹89,999",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
  },
  {
    id: 4,
    title: "Smart Watch",
    price: "₹5,999",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
];

export default function App() {
  return (
    <div className="bg-[#E3E6E6] min-h-screen">
      {/* NAVBAR */}
      <nav className="bg-[#131921] text-white px-4 py-3 flex items-center justify-between flex-wrap gap-4">
        {/* LOGO */}
        <div className="text-3xl font-bold">
          amazon<span className="text-yellow-400">.</span>
        </div>

        {/* SEARCH BAR */}
        <div className="flex flex-1 max-w-3xl min-w-[250px]">
          <input
            type="text"
            placeholder="Search Amazon"
            className="w-full px-4 py-2 text-black outline-none rounded-l-md"
          />

          <button className="bg-yellow-400 px-4 rounded-r-md hover:bg-yellow-500 transition">
            <Search className="text-black" />
          </button>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-6 text-sm">
          <div className="hidden md:block">
            <p>Hello, Sign in</p>
            <h2 className="font-bold">Accounts & Lists</h2>
          </div>

          <div className="hidden md:block">
            <p>Returns</p>
            <h2 className="font-bold">& Orders</h2>
          </div>

          <div className="flex items-center gap-2 cursor-pointer">
            <ShoppingCart size={30} />
            <span className="font-bold">Cart</span>
          </div>
        </div>
      </nav>

      {/* SECOND NAVBAR */}
      <div className="bg-[#232F3E] text-white px-4 py-2 flex items-center gap-6 overflow-x-auto text-sm">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <Menu size={20} />
          <span>All</span>
        </div>

        <p className="whitespace-nowrap">Today's Deals</p>
        <p className="whitespace-nowrap">Customer Service</p>
        <p className="whitespace-nowrap">Gift Cards</p>
        <p className="whitespace-nowrap">Sell</p>
      </div>

      {/* HERO SECTION */}
      <div
        className="h-[300px] md:h-[400px] bg-cover bg-center flex items-end"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1400')",
        }}
      >
        <div className="bg-white p-6 m-4 md:m-10 shadow-lg max-w-xl rounded-md">
          <h1 className="text-2xl md:text-4xl font-bold mb-3">
            Welcome to Amazon Clone
          </h1>

          <p className="text-gray-700 text-sm md:text-base">
            Shop electronics, fashion, gadgets and more at amazing prices.
          </p>
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="px-4 md:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md hover:shadow-2xl transition duration-300 overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-64 w-full object-cover"
            />

            <div className="p-4">
              <h2 className="text-lg font-semibold mb-2">
                {product.title}
              </h2>

              <p className="text-2xl font-bold mb-4">
                {product.price}
              </p>

              <button className="w-full bg-yellow-400 hover:bg-yellow-500 py-2 rounded-full font-semibold transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
   </div>

{/* FOOTER START */}

<footer className="bg-[#232F3E] text-white mt-10">

  <div className="bg-[#37475A] text-center py-4 hover:bg-[#485769] cursor-pointer">
    Back to top
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-8 md:px-20 py-12">

    <div>
      <h2 className="font-bold text-lg mb-4">
        Get to Know Us
      </h2>

      <ul className="space-y-2 text-gray-300">
        <li>About Amazon</li>
        <li>Careers</li>
        <li>Press Releases</li>
        <li>Amazon Science</li>
      </ul>
    </div>

    <div>
      <h2 className="font-bold text-lg mb-4">
        Connect with Us
      </h2>

      <ul className="space-y-2 text-gray-300">
        <li>Facebook</li>
        <li>Twitter</li>
        <li>Instagram</li>
      </ul>
    </div>

    <div>
      <h2 className="font-bold text-lg mb-4">
        Make Money with Us
      </h2>

      <ul className="space-y-2 text-gray-300">
        <li>Sell on Amazon</li>
        <li>Amazon Global Selling</li>
        <li>Become an Affiliate</li>
        <li>Advertise Your Products</li>
      </ul>
    </div>

    <div>
      <h2 className="font-bold text-lg mb-4">
        Let Us Help You
      </h2>

      <ul className="space-y-2 text-gray-300">
        <li>Your Account</li>
        <li>Returns Centre</li>
        <li>Purchase Protection</li>
        <li>Amazon App Download</li>
        <li>Help</li>
      </ul>
    </div>

  </div>

  <div className="border-t border-gray-600 text-center py-6 text-gray-300">
    © 2026 Amazon Clone
  </div>

</footer>

    </div>
  );
}