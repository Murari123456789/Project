import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ArrowRight, ShoppingCart, Eye } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';

const Home = () => {
  const { products } = useProducts();
  const { addToCart } = useCart();
  
  // Get featured products (first 4)
  const featuredProducts = products.slice(0, 4);

  const handleAddToCart = (product: any) => {
    addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-white w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 via-white to-gray-50 text-gray-900 py-24 md:py-40 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-8 text-gray-900 leading-tight">
              Welcome to Store
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Discover the latest Apple products and innovations. Experience premium technology designed for your lifestyle.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/products">
                <Button size="lg" className="bg-gray-900 text-white hover:bg-gray-800 px-8 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/products">
                <Button size="lg" variant="outline" className="px-8 py-6 text-lg font-semibold rounded-lg border-2 border-gray-900 hover:bg-gray-50 transition-all duration-300">
                  Browse Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      {featuredProducts.length > 0 && (
        <section className="py-24 md:py-32 bg-white border-t border-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Featured Products</h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Explore our handpicked selection of premium products
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <Link to={`/product/${product._id}`} className="block">
                    <div className="relative h-64 bg-gray-100">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x400?text=No+Image';
                        }}
                      />
                    </div>
                  </Link>
                  <div className="p-6">
                    <Link to={`/product/${product._id}`}>
                      <h3 className="text-lg font-semibold mb-3 line-clamp-1 hover:text-gray-600 transition">{product.name}</h3>
                    </Link>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                    </div>
                    <div className="flex gap-3">
                      <Button
                        onClick={() => handleAddToCart(product)}
                        className="flex-1 bg-gray-900 text-white hover:bg-gray-800"
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Link to={`/product/${product._id}`}>
                        <Button variant="outline" className="px-4">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link to="/products">
                <Button variant="outline" className="px-8 py-3">
                  View All Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
