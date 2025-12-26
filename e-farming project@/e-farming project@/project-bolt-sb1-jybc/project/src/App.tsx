import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Homepage from './pages/Homepage';
import Login from './pages/Login';
import Register from './pages/Register';
import FarmerDashboard from './pages/FarmerDashboard';
import BuyerDashboard from './pages/BuyerDashboard';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import { User, Product, ShopProduct, CartItem, Order } from './types';
import { mockProducts } from './data/mockData';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('farmingUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('farmingUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('farmingUser');
  };

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
    };
    setProducts(prev => [...prev, newProduct]);
  };

  const addToCart = (product: ShopProduct, quantity: number, selectedLocation: string) => {
    const existingItem = cartItems.find(item => 
      item.productId === product.id && item.selectedLocation === selectedLocation
    );

    if (existingItem) {
      setCartItems(prev => prev.map(item =>
        item.productId === product.id && item.selectedLocation === selectedLocation
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCartItems(prev => [...prev, {
        productId: product.id,
        product,
        quantity,
        selectedLocation
      }]);
    }
  };

  const updateCartItem = (productId: string, location: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems(prev => prev.filter(item => 
        !(item.productId === productId && item.selectedLocation === location)
      ));
    } else {
      setCartItems(prev => prev.map(item =>
        item.productId === productId && item.selectedLocation === location
          ? { ...item, quantity }
          : item
      ));
    }
  };

  const removeFromCart = (productId: string, location: string) => {
    setCartItems(prev => prev.filter(item => 
      !(item.productId === productId && item.selectedLocation === location)
    ));
  };

  const createOrder = (cartItems: CartItem[], deliveryAddress: string) => {
    const totalAmount = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const tax = Math.round(totalAmount * 0.18);
    const finalAmount = totalAmount + tax;

    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      userId: user?.id || '',
      items: cartItems.map(item => ({
        productId: item.productId,
        product: item.product,
        quantity: item.quantity,
        selectedLocation: item.selectedLocation
      })),
      totalAmount: finalAmount,
      orderDate: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
      status: 'pending',
      deliveryAddress,
      trackingNumber: `TRK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    };

    setOrders(prev => [...prev, newOrder]);
    setCartItems([]);
    return newOrder;
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar user={user} onLogout={handleLogout} cartItemsCount={cartItems.length} />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/shop" element={<Shop onAddToCart={addToCart} />} />
          <Route path="/product/:id" element={<ProductDetail onAddToCart={addToCart} />} />
          <Route 
            path="/cart" 
            element={
              user ? (
                <Cart 
                  cartItems={cartItems} 
                  onUpdateItem={updateCartItem}
                  onRemoveItem={removeFromCart}
                />
              ) : (
                <Navigate to="/login" />
              )
            } 
          />
          <Route 
            path="/checkout" 
            element={
              user ? (
                <Checkout 
                  cartItems={cartItems} 
                  user={user}
                  onOrderComplete={createOrder}
                />
              ) : (
                <Navigate to="/login" />
              )
            } 
          />
          <Route 
            path="/login" 
            element={user ? <Navigate to={user.role === 'farmer' ? '/farmer-dashboard' : '/buyer-dashboard'} /> : <Login onLogin={handleLogin} />} 
          />
          <Route 
            path="/register" 
            element={user ? <Navigate to={user.role === 'farmer' ? '/farmer-dashboard' : '/buyer-dashboard'} /> : <Register onLogin={handleLogin} />} 
          />
          <Route 
            path="/farmer-dashboard" 
            element={user?.role === 'farmer' ? <FarmerDashboard user={user} products={products} onAddProduct={addProduct} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/buyer-dashboard" 
            element={user?.role === 'buyer' ? <BuyerDashboard products={products} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/orders" 
            element={user ? <Orders user={user} orders={orders} /> : <Navigate to="/login" />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;