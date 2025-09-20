import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { assets } from '../../public/assets/assets';
import { getImageUrl } from '../utils/imageUtils';

const MyOrders = () => {
  const { token, backendUrl, axios, user, fetchUser } = useAppContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [trackingId, setTrackingId] = useState('');

  // Ensure user is fetched if not available
  useEffect(() => {
    if (!user?._id && token) {
      fetchUser();
    }
  }, [user, token, fetchUser]);

  // Fetch user orders
  const fetchOrders = async () => {
    try {
      setLoading(true);
      
      if (!token) {
        console.log('No token available');
        setLoading(false);
        return;
      }

      const { data } = await axios.get('/api/order/my-orders');

      if (data.success) {
        setOrders(data.orders || []);
      } else {
        console.error('Failed to fetch orders:', data.message || data.msg);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  // Track order by tracking ID
  const trackOrder = async () => {
    if (!trackingId.trim()) return;
    
    try {
      const response = await fetch(`${backendUrl}/api/order/track/${trackingId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      if (data.success) {
        setSelectedOrder(data.tracking);
      } else {
        alert('Order not found with this tracking ID');
      }
    } catch (error) {
      console.error('Error tracking order:', error);
      alert('Error tracking order');
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  const getStatusColor = (status) => {
    const colors = {
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Processing': 'bg-blue-100 text-blue-800',
      'Shipped': 'bg-purple-100 text-purple-800',
      'Out for Delivery': 'bg-orange-100 text-orange-800',
      'Delivered': 'bg-green-100 text-green-800',
      'Cancelled': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      'Pending': '⏳',
      'Processing': '⚙️',
      'Shipped': '🚛',
      'Out for Delivery': '🚚',
      'Delivered': '✅',
      'Cancelled': '❌'
    };
    return icons[status] || '📦';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 mt-16 pt-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">My Orders</h1>
          
          {/* Track Order Section */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-3">Track Your Order</h3>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Enter tracking ID (e.g., GE123456789)"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <button
                onClick={trackOrder}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Track
              </button>
            </div>
          </div>
        </div>

        {/* Tracking Results */}
        {selectedOrder && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="text-xl font-semibold mb-4">Tracking Details</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p><strong>Tracking ID:</strong> {selectedOrder.trackingId}</p>
                <p><strong>Status:</strong> 
                  <span className={`ml-2 px-3 py-1 rounded-full text-sm ${getStatusColor(selectedOrder.status)}`}>
                    {getStatusIcon(selectedOrder.status)} {selectedOrder.status}
                  </span>
                </p>
                <p><strong>Courier:</strong> {selectedOrder.courierPartner}</p>
                {selectedOrder.estimatedDelivery && (
                  <p><strong>Estimated Delivery:</strong> {formatDate(selectedOrder.estimatedDelivery)}</p>
                )}
              </div>
              <div>
                <h4 className="font-semibold mb-2">Tracking History:</h4>
                <div className="space-y-2">
                  {selectedOrder.trackingHistory?.map((history, index) => (
                    <div key={index} className="flex items-center gap-3 text-sm">
                      <span className="text-lg">{getStatusIcon(history.status)}</span>
                      <div>
                        <p className="font-medium">{history.status}</p>
                        <p className="text-gray-600">{formatDate(history.timestamp)}</p>
                        {history.note && <p className="text-gray-500">{history.note}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Orders List */}
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 opacity-50 bg-gray-200 rounded-full flex items-center justify-center">
                📦
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No Orders Yet</h3>
              <p className="text-gray-500">You haven't placed any orders yet. Start shopping to see your orders here!</p>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order._id} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4">
                  <div className="mb-4 lg:mb-0">
                    <h3 className="text-lg font-semibold">Order #{order.trackingId}</h3>
                    <p className="text-gray-600">Placed on {formatDate(order.createdAt)}</p>
                    <p className="text-sm text-gray-500">Courier: {order.courierPartner}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)} {order.status}
                    </span>
                    <p className="text-lg font-bold mt-2">${order.amount}</p>
                    {order.estimatedDelivery && (
                      <p className="text-sm text-gray-600">
                        Est. delivery: {formatDate(order.estimatedDelivery)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Order Items */}
                                {/* Order Items */}
                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-3">Items ({order.items.filter(item => item.product).length})</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {order.items.filter(item => item.product).map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <img 
                          src={item.product?.image?.[0] ? getImageUrl(item.product.image[0]) : '/assets/box_icon.svg'} 
                          alt={item.product?.name || 'Product'}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-sm">{item.product?.name || 'Product Unavailable'}</p>
                          <p className="text-gray-600 text-sm">Qty: {item.quantity}</p>
                          <p className="text-green-600 font-semibold text-sm">
                            ${item.product?.offerPrice || 'N/A'}
                          </p>
                        </div>
                      </div>
                    ))}
                    {order.items.filter(item => !item.product).length > 0 && (
                      <div className="col-span-full p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-yellow-800 text-sm">
                          ⚠️ {order.items.filter(item => !item.product).length} item(s) unavailable (product may have been removed)
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Tracking History */}
                {order.trackingHistory && order.trackingHistory.length > 0 && (
                  <div className="border-t pt-4 mt-4">
                    <h4 className="font-semibold mb-3">Tracking History</h4>
                    <div className="space-y-2">
                      {order.trackingHistory.slice(0, 3).map((history, index) => (
                        <div key={index} className="flex items-center gap-3 text-sm">
                          <span className="text-lg">{getStatusIcon(history.status)}</span>
                          <div className="flex-1">
                            <div className="flex justify-between items-center">
                              <span className="font-medium">{history.status}</span>
                              <span className="text-gray-500">{formatDate(history.timestamp)}</span>
                            </div>
                            {history.note && <p className="text-gray-600">{history.note}</p>}
                          </div>
                        </div>
                      ))}
                      {order.trackingHistory.length > 3 && (
                        <p className="text-sm text-gray-500 text-center">
                          +{order.trackingHistory.length - 3} more updates
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
