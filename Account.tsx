import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Package, LogOut, Clock, CheckCircle, Truck, MapPin } from 'lucide-react';
import { useAuth, Order } from '../context/AuthContext';

const statusConfig: Record<Order['status'], { color: string; icon: React.ElementType; label: string }> = {
  pending: { color: 'text-yellow-600 bg-yellow-50', icon: Clock, label: 'Pending' },
  processing: { color: 'text-blue-600 bg-blue-50', icon: Package, label: 'Processing' },
  shipped: { color: 'text-purple-600 bg-purple-50', icon: Truck, label: 'Shipped' },
  delivered: { color: 'text-green-600 bg-green-50', icon: CheckCircle, label: 'Delivered' },
  cancelled: { color: 'text-red-600 bg-red-50', icon: Clock, label: 'Cancelled' },
};

export const Account: React.FC = () => {
  const { user, orders, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl text-charcoal mb-4">Please Login</h1>
          <p className="text-brown mb-8">You need to login to view your account.</p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-8 py-4 bg-olive text-cream font-medium rounded-xl hover:bg-olive-dark transition-colors"
          >
            Login
          </Link>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 border border-beige/30">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-olive/10 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-olive" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-semibold text-charcoal">{user?.name}</h2>
                  <p className="text-sm text-brown-light">{user?.email}</p>
                </div>
              </div>

              <nav className="space-y-2">
                <Link
                  to="/account"
                  className="flex items-center gap-3 px-4 py-3 bg-olive/10 text-olive rounded-xl"
                >
                  <Package className="w-5 h-5" />
                  My Orders
                </Link>
                {user?.isAdmin && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-3 px-4 py-3 text-charcoal hover:bg-beige-light rounded-xl transition-colors"
                  >
                    <User className="w-5 h-5" />
                    Admin Dashboard
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors w-full"
                >
                  <LogOut className="w-5 h-5" />
                  Logout
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <h1 className="font-serif text-3xl font-bold text-charcoal mb-6">My Orders</h1>

            {orders.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 border border-beige/30 text-center">
                <Package className="w-16 h-16 text-brown-light mx-auto mb-4" />
                <h3 className="font-serif text-xl text-charcoal mb-2">No Orders Yet</h3>
                <p className="text-brown-light mb-6">Start shopping to see your orders here.</p>
                <Link
                  to="/shop"
                  className="inline-flex px-6 py-3 bg-olive text-cream font-medium rounded-xl hover:bg-olive-dark transition-colors"
                >
                  Shop Now
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => {
                  const status = statusConfig[order.status];
                  const StatusIcon = status.icon;

                  return (
                    <div
                      key={order.id}
                      className="bg-white rounded-2xl p-6 border border-beige/30"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                        <div>
                          <h3 className="font-serif text-lg font-semibold text-charcoal">
                            Order #{order.id}
                          </h3>
                          <p className="text-sm text-brown-light">
                            Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                            })}
                          </p>
                        </div>
                        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${status.color}`}>
                          <StatusIcon className="w-4 h-4" />
                          <span className="text-sm font-medium">{status.label}</span>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4 mb-4">
                        {order.items.slice(0, 2).map((item, index) => (
                          <div key={index} className="flex gap-4">
                            <img
                              src={item.image}
                              alt={item.productName}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                            <div>
                              <p className="font-medium text-charcoal line-clamp-1">{item.productName}</p>
                              <p className="text-sm text-brown-light">Qty: {item.quantity}</p>
                              <p className="text-sm font-medium text-charcoal">₹{item.price * item.quantity}</p>
                            </div>
                          </div>
                        ))}
                        {order.items.length > 2 && (
                          <p className="text-sm text-brown-light">
                            +{order.items.length - 2} more items
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t border-beige gap-4">
                        <div className="flex items-center gap-2 text-sm text-brown">
                          <MapPin className="w-4 h-4" />
                          {order.shippingAddress.city}, {order.shippingAddress.state}
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-lg font-semibold text-charcoal">₹{order.total}</span>
                          <span className="text-sm text-olive">{order.paymentMethod}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
