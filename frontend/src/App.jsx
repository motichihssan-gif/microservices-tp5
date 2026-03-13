import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_CUSTOMERS = (import.meta.env.VITE_API_CUSTOMERS || 'http://localhost:5555').replace(/\/$/, "");
const API_BOOKS = (import.meta.env.VITE_API_BOOKS || 'http://localhost:4545').replace(/\/$/, "");
const API_ORDERS = (import.meta.env.VITE_API_ORDERS || 'http://localhost:6666').replace(/\/$/, "");

function App() {
  const [customers, setCustomers] = useState([]);
  const [books, setBooks] = useState([]);
  const [orders, setOrders] = useState([]);
  
  // Forms states
  const [customerForm, setCustomerForm] = useState({ name: '', email: '' });
  const [bookForm, setBookForm] = useState({ title: '', author: '', publisher: '', numberPages: '' });
  const [orderForm, setOrderForm] = useState({ CustomerID: '', BookID: '' });

  // Order Details (Aggregation route result)
  const [orderDetails, setOrderDetails] = useState({});

  useEffect(() => {
    fetchCustomers();
    fetchBooks();
    fetchOrders();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await axios.get(`${API_CUSTOMERS}/customers`);
      setCustomers(res.data.customers || []);
    } catch (err) {
      console.error('Failed to fetch customers', err);
    }
  };

  const fetchBooks = async () => {
    try {
      const res = await axios.get(`${API_BOOKS}/books`);
      setBooks(res.data || []);
    } catch (err) {
      console.error('Failed to fetch books', err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${API_ORDERS}/orders`);
      setOrders(res.data || []);
    } catch (err) {
      console.error('Failed to fetch orders', err);
    }
  };

  const addCustomer = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_CUSTOMERS}/customer`, customerForm);
      setCustomerForm({ name: '', email: '' });
      fetchCustomers();
    } catch (err) {
      alert('Error adding customer');
    }
  };

  const addBook = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BOOKS}/book`, {
        ...bookForm,
        numberPages: parseInt(bookForm.numberPages) || 0
      });
      setBookForm({ title: '', author: '', publisher: '', numberPages: '' });
      fetchBooks();
    } catch (err) {
      alert('Error adding book');
    }
  };

  const addOrder = async (e) => {
    e.preventDefault();
    if (!orderForm.CustomerID || !orderForm.BookID) return alert("Select both a customer and a book!");
    
    try {
      await axios.post(`${API_ORDERS}/order`, {
        CustomerID: orderForm.CustomerID,
        BookID: orderForm.BookID,
        initialDate: new Date().toISOString(),
        deliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      });
      setOrderForm({ CustomerID: '', BookID: '' });
      fetchOrders();
    } catch (err) {
      alert('Error adding order');
    }
  };

  const loadOrderDetails = async (id) => {
    try {
      const res = await axios.get(`${API_ORDERS}/order/${id}`);
      setOrderDetails(prev => ({
        ...prev,
        [id]: res.data.order
      }));
    } catch (err) {
      console.error('Failed to load order details for ' + id, err);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Microservices Architecture UI</h1>
        <p className="item-subtitle">A React interface communicating with Books, Customers, and Orders Node.js services.</p>
      </header>

      <div className="grid">
        
        {/* CUSTOMERS COLUMN */}
        <div className="card">
          <h2>👥 Customers Service</h2>
          <form onSubmit={addCustomer}>
            <input placeholder="Name" value={customerForm.name} onChange={e => setCustomerForm({...customerForm, name: e.target.value})} required />
            <input placeholder="Email" type="email" value={customerForm.email} onChange={e => setCustomerForm({...customerForm, email: e.target.value})} required />
            <button type="submit">Add Customer</button>
          </form>

          <div className="list">
            {customers.map(c => (
              <div key={c._id} className="list-item">
                <span className="item-title">{c.name}</span>
                <span className="item-subtitle">{c.email}</span>
              </div>
            ))}
          </div>
        </div>

        {/* BOOKS COLUMN */}
        <div className="card">
          <h2>📚 Books Service</h2>
          <form onSubmit={addBook}>
            <input placeholder="Title" value={bookForm.title} onChange={e => setBookForm({...bookForm, title: e.target.value})} required />
            <input placeholder="Author" value={bookForm.author} onChange={e => setBookForm({...bookForm, author: e.target.value})} required />
            <input placeholder="Publisher" value={bookForm.publisher} onChange={e => setBookForm({...bookForm, publisher: e.target.value})} />
            <button type="submit">Add Book</button>
          </form>

          <div className="list">
            {books.map(b => (
              <div key={b._id} className="list-item">
                <span className="item-title">{b.title}</span>
                <span className="item-subtitle">by {b.author} ({b.publisher})</span>
              </div>
            ))}
          </div>
        </div>

        {/* ORDERS COLUMN */}
        <div className="card">
          <h2>📦 Orders Service</h2>
          <form onSubmit={addOrder}>
            <select value={orderForm.CustomerID} onChange={e => setOrderForm({...orderForm, CustomerID: e.target.value})} required>
              <option value="">-- Select Customer --</option>
              {customers.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            <select value={orderForm.BookID} onChange={e => setOrderForm({...orderForm, BookID: e.target.value})} required>
              <option value="">-- Select Book --</option>
              {books.map(b => <option key={b._id} value={b._id}>{b.title}</option>)}
            </select>
            <button type="submit">Place Order</button>
          </form>

          <div className="list">
            {orders.map(o => (
              <div key={o._id} className="list-item">
                <span className="item-subtitle">Order ID: {o._id.substring(o._id.length - 6)}</span>
                
                {orderDetails[o._id] ? (
                  <div className="magic-route">
                    <strong>{orderDetails[o._id].customerName}</strong> &nbsp;ordered&nbsp; <strong>{orderDetails[o._id].bookTitle}</strong>
                  </div>
                ) : (
                  <button onClick={() => loadOrderDetails(o._id)} style={{marginTop: '0.5rem', background: '#eab308', color: '#000'}}>
                    Fetch Aggregated Details
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
