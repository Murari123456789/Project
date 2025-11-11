import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div style={{ minHeight: '100vh', width: '100%', backgroundColor: '#ffffff' }}>
      {/* Hero Section */}
      <section style={{ 
        position: 'relative',
        background: 'linear-gradient(to bottom right, #f9fafb, #ffffff, #f9fafb)',
        color: '#111827',
        padding: '80px 16px',
        overflow: 'hidden'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px', position: 'relative', zIndex: 10 }}>
          <div style={{ maxWidth: '896px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ marginBottom: '24px' }}>
              <span style={{ fontSize: '48px', display: 'inline-block', marginBottom: '16px' }}>
                Store
              </span>
            </div>
            <h1 style={{ 
              fontSize: '48px',
              fontWeight: 'bold',
              marginBottom: '24px',
              color: '#111827',
              lineHeight: '1.2'
            }}>
              Welcome to Store
            </h1>
            <p style={{ 
              fontSize: '20px',
              color: '#4b5563',
              marginBottom: '40px',
              maxWidth: '672px',
              margin: '0 auto 40px',
              lineHeight: '1.6'
            }}>
              Discover the latest Apple products and innovations. Experience premium technology designed for your lifestyle.
            </p>
            <div style={{ 
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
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

      {/* Features Section */}
      <section style={{ 
        padding: '80px 16px',
        backgroundColor: '#ffffff',
        borderTop: '1px solid #e5e7eb'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '48px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '64px',
                height: '64px',
                backgroundColor: '#f3f4f6',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px'
              }}>
                <svg style={{ width: '32px', height: '32px', color: '#4b5563' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px', color: '#111827' }}>
                Free Shipping
              </h3>
              <p style={{ color: '#4b5563', lineHeight: '1.6' }}>
                On orders over $50. Fast and reliable delivery to your door.
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '64px',
                height: '64px',
                backgroundColor: '#f3f4f6',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px'
              }}>
                <svg style={{ width: '32px', height: '32px', color: '#4b5563' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px', color: '#111827' }}>
                Easy Returns
              </h3>
              <p style={{ color: '#4b5563', lineHeight: '1.6' }}>
                30-day return policy. Shop with confidence and peace of mind.
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '64px',
                height: '64px',
                backgroundColor: '#f3f4f6',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px'
              }}>
                <svg style={{ width: '32px', height: '32px', color: '#4b5563' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px', color: '#111827' }}>
                Secure Payment
              </h3>
              <p style={{ color: '#4b5563', lineHeight: '1.6' }}>
                100% secure checkout. Your payment information is always protected.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
