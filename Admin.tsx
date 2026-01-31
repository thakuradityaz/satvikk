import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Package, Clock, CheckCircle, Download, ChevronDown, ShoppingBag, DollarSign } from 'lucide-react';
import { useAuth, Order } from '../context/AuthContext';

const statusConfig: Record<Order['status'], { color: string; bgColor: string; label: string }> = {
  pending: { color: 'text-yellow-600', bgColor: 'bg-yellow-50', label: 'Pending' },
  processing: { color: 'text-blue-600', bgColor: 'bg-blue-50', label: 'Processing' },
  shipped: { color: 'text-purple-600', bgColor: 'bg-purple-50', label: 'Shipped' },
  delivered: { color: 'text-green-600', bgColor: 'bg-green-50', label: 'Delivered' },
  cancelled: { color: 'text-red-600', bgColor: 'bg-red-50', label: 'Cancelled' },
};

export const Admin: React.FC = () => {
  const { user, getAllOrders, updateOrderStatus, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  if (!isAuthenticated || !user?.isAdmin) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl text-charcoal mb-4">Access Denied</h1>
          <p className="text-brown mb-8">You need admin privileges to access this page.</p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-8 py-4 bg-olive text-cream font-medium rounded-xl hover:bg-olive-dark transition-colors"
          >
            Login as Admin
          </Link>
        </div>
      </div>
    );
  }

  const orders = getAllOrders();

  const stats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter((o) => o.status === 'pending').length,
    totalRevenue: orders.filter((o) => o.paymentStatus === 'paid').reduce((sum, o) => sum + o.total, 0),
    deliveredOrders: orders.filter((o) => o.status === 'delivered').length,
  };

  const handleStatusChange = (orderId: string, status: Order['status']) => {
    updateOrderStatus(orderId, status);
    setSelectedOrder(null);
  };

  const downloadInvoice = (order: Order) => {
    // Generate a simple invoice text
    const invoiceContent = `
SATTVIC ESSENCE - INVOICE
========================

Order ID: ${order.id}
Date: ${new Date(order.createdAt).toLocaleDateString()}

Shipping Address:
${order.shippingAddress.name}
${order.shippingAddress.street}
${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.pincode}
Phone: ${order.shippingAddress.phone}

Items:
${order.items.map((item) => `- ${item.productName} x${item.quantity} - ₹${item.price * item.quantity}`).join('\n')}

------------------------
Total: ₹${order.total}
Payment Method: ${order.paymentMethod}
Payment Status: ${order.paymentStatus.toUpperCase()}
------------------------

Thank you for shopping with Sattvic Essence!
    `;

    const blob = new Blob([invoiceContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice-${order.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-serif text-4xl font-bold text-charcoal">Admin Dashboard</h1>
            <p className="text-brown mt-1">Manage orders and monitor your store</p>
          </div>
          <Link
            to="/shop"
            className="px-6 py-3 border border-olive text-olive font-medium rounded-xl hover:bg-olive hover:text-cream transition-colors"
          >
            View Store
          </Link>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-beige/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-brown-light text-sm">Total Orders</p>
                <p className="text-3xl font-bold text-charcoal mt-1">{stats.totalOrders}</p>
              </div>
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-beige/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-brown-light text-sm">Pending Orders</p>
                <p className="text-3xl font-bold text-charcoal mt-1">{stats.pendingOrders}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-beige/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-brown-light text-sm">Total Revenue</p>
                <p className="text-3xl font-bold text-charcoal mt-1">₹{stats.totalRevenue}</p>
              </div>
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-beige/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-brown-light text-sm">Delivered</p>
                <p className="text-3xl font-bold text-charcoal mt-1">{stats.deliveredOrders}</p>
              </div>
              <div className="w-12 h-12 bg-olive/10 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-olive" />
              </div>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-2xl border border-beige/30 overflow-hidden">
          <div className="p-6 border-b border-beige">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">All Orders</h2>
          </div>

          {orders.length === 0 ? (
            <div className="p-12 text-center">
              <Package className="w-16 h-16 text-brown-light mx-auto mb-4" />
              <p className="text-brown">No orders yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-cream-dark">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Order ID</th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Customer</th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Date</th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Amount</th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Payment</th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Status</th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => {
                    const status = statusConfig[order.status];
                    return (
                      <tr key={order.id} className="border-b border-beige/30 last:border-0">
                        <td className="px-6 py-4">
                          <span className="font-medium text-charcoal">#{order.id}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-charcoal">{order.shippingAddress.name}</p>
                            <p className="text-sm text-brown-light">{order.shippingAddress.phone}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-brown">
                          {new Date(order.createdAt).toLocaleDateString('en-IN')}
                        </td>
                        <td className="px-6 py-4 font-medium text-charcoal">₹{order.total}</td>
                        <td className="px-6 py-4">
                          <span className={`text-sm ${order.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>
                            {order.paymentStatus.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="relative">
                            <button
                              onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${status.color} ${status.bgColor}`}
                            >
                              {status.label}
                              <ChevronDown className="w-4 h-4" />
                            </button>
                            {selectedOrder === order.id && (
                              <div className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-lg border border-beige z-10 py-2 min-w-[150px]">
                                {(['pending', 'processing', 'shipped', 'delivered', 'cancelled'] as Order['status'][]).map(
                                  (s) => (
                                    <button
                                      key={s}
                                      onClick={() => handleStatusChange(order.id, s)}
                                      className={`w-full text-left px-4 py-2 text-sm hover:bg-cream-dark ${
                                        order.status === s ? 'font-medium text-olive' : 'text-charcoal'
                                      }`}
                                    >
                                      {statusConfig[s].label}
                                    </button>
                                  )
                                )}
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => downloadInvoice(order)}
                            className="p-2 text-brown hover:text-olive transition-colors"
                            title="Download Invoice"
                          >
                            <Download className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
