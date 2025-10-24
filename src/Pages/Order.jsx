import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const Order = () => {
  const { drugID } = useParams();
  const navigate = useNavigate();

  const [drug, setDrug] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [bill, setBill] = useState(null);

  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!user || user.role !== 'Pharmacy') {
      setMessage("🔒 Access denied. Only Pharmacy users can place orders.");
      setTimeout(() => navigate('/Login'), 10000);
      return;
    }

    fetchDrug();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drugID]);

  const fetchDrug = async () => {
    try {
      const res = await axios.get(`https://localhost:7155/api/Drug/${drugID}`);
      setDrug(res.data);
    } catch (error) {
      console.error('Failed to load drug:', error);
    }
  };

  const handleQuantity = (delta) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  const handleOrder = async () => {
    if (!drug) return;

    const totalPrice = quantity * parseFloat(drug.pricePerUnit);

    const orderPayload = {
      PharmacyID: 2, // hardcoded
      OrderDate: new Date().toISOString(),
      Status: 'Pending',
      OrderItems: [
        {
          DrugID: drugID,
          Quantity: quantity,
          TotalPrice: totalPrice,
        },
      ],
    };

    try {
      const response = await axios.post('https://localhost:7155/api/Order/add', orderPayload);
      setMessage('✅ Order placed successfully!');
      setOrderSuccess(true);
      setBill({
        drugName: drug.name,
        quantity,
        unitPrice: Number(drug.pricePerUnit).toFixed(2),
        totalPrice: totalPrice.toFixed(2),
        orderId: response.data.orderId,
      });

      setTimeout(() => navigate('/pages/Order'), 40000);
    } catch (err) {
      console.error('Error placing order:', err);
      setMessage('❌ Failed to place order.');
    }
  };

  if (!user || user.role !== 'Pharmacy') {
    return (
      <div className="flex justify-center items-center min-h-screen text-red-600 text-lg font-semibold">
        Access Denied. Redirecting to Login...
      </div>
    );
  }

  if (!drug) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-600">
        Loading drug details...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-tr from-gray-50 to-indigo-100 p-8 flex justify-center items-start">
      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full p-10">
        <h1 className="text-3xl font-extrabold text-indigo-700 mb-8 text-center">
          Place Your Order
        </h1>

        {message && (
          <div
            className={`mb-6 text-center text-md font-semibold ${
              orderSuccess ? 'text-green-700' : 'text-red-700'
            }`}
          >
            {message}
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-10">
          {/* Left side: Image & Basic info */}
          <div className="md:w-1/2 flex flex-col items-center">
            {drug.imageUrl ? (
              <img
                src={drug.imageUrl}
                alt={drug.name}
                className="rounded-lg shadow-lg w-full max-w-md object-cover"
              />
            ) : (
              <div className="w-full max-w-md h-64 bg-gray-300 rounded-lg flex items-center justify-center text-gray-500 font-semibold">
                No Image Available
              </div>
            )}
            <h2 className="mt-6 text-2xl font-bold text-indigo-800">{drug.name}</h2>
            <p className="text-gray-600 mt-1 italic text-center max-w-xs">
              {drug.genericName} • {drug.dosageForm} • {drug.strength}
            </p>
            <p className="text-sm text-gray-500 mt-3 max-w-xs text-center">
              Manufacturer: <span className="font-medium">{drug.manufacturerName}</span>
            </p>
          </div>

          {/* Right side: Order form */}
          <div className="md:w-1/2 flex flex-col justify-between">
            <div>
              <p className="text-lg font-semibold text-green-700 mb-2">
                Price per unit: Rs. {Number(drug.pricePerUnit).toFixed(2)}
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">{drug.description}</p>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 mb-6">
                <button
                  onClick={() => handleQuantity(-1)}
                  className="bg-indigo-200 hover:bg-indigo-300 text-indigo-900 rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold select-none transition"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="text-2xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => handleQuantity(1)}
                  className="bg-indigo-200 hover:bg-indigo-300 text-indigo-900 rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold select-none transition"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              {/* Total Price */}
              <div className="text-xl font-semibold text-indigo-800">
                Total: Rs. {(quantity * Number(drug.pricePerUnit)).toFixed(2)}
              </div>
            </div>

            {/* Order Button */}
            <button
              onClick={handleOrder}
              disabled={orderSuccess}
              className="mt-8 w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {orderSuccess ? 'Order Placed' : 'Confirm Order'}
            </button>
          </div>
        </div>

        {/* Bill Summary */}
        {orderSuccess && bill && (
          <div className="mt-10 bg-indigo-50 border border-indigo-300 rounded-lg p-6 text-indigo-900 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span role="img" aria-label="bill">
                🧾
              </span>{' '}
              Bill Summary
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <strong>Order ID:</strong> #{bill.orderId}
              </li>
              <li>
                <strong>Drug:</strong> {bill.drugName}
              </li>
              <li>
                <strong>Quantity:</strong> {bill.quantity}
              </li>
              <li>
                <strong>Unit Price:</strong> Rs. {bill.unitPrice}
              </li>
              <li>
                <strong>Total Price:</strong> Rs. {bill.totalPrice}
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Order;
