import React, { useContext, useState } from 'react';
import './Transaction.css';
import { AppContext } from '../../context/AppContext';

const Transaction = () => {

  const { userdata, setUserdata } = useContext(AppContext);

  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortType, setSortType] = useState('latest');
  const [role, setRole] = useState('viewer');

  const [newTxn, setNewTxn] = useState({
    date: '',
    description: '',
    category: '',
    type: 'expense',
    amount: ''
  });

  let filteredData = userdata
    .filter(item => {
      if (filterType === 'all') return true;
      return item.type === filterType;
    })
    .filter(item =>
      item.description.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortType === 'latest') return new Date(b.date) - new Date(a.date);
      if (sortType === 'oldest') return new Date(a.date) - new Date(b.date);
      if (sortType === 'high') return b.amount - a.amount;
      if (sortType === 'low') return a.amount - b.amount;
      return 0;
    });

  const handleAdd = () => {
    if (!newTxn.description || !newTxn.amount) return;

    setUserdata([
      ...userdata,
      { ...newTxn, amount: Number(newTxn.amount) }
    ]);

    setNewTxn({
      date: '',
      description: '',
      category: '',
      type: 'expense',
      amount: ''
    });
  };

  return (
    <div className='transaction1'>
      <h1>Transactions</h1>

      <div className="controls">
        <select onChange={(e) => setRole(e.target.value)} className='role4'>
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        <input type="text" placeholder="Search..." onChange={(e) => setSearch(e.target.value)}
          className='role4' />

        <select onChange={(e) => setFilterType(e.target.value)} className='role4'>
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select onChange={(e) => setSortType(e.target.value)} className='role4'>
          <option value="latest">Latest</option>
          <option value="oldest">Oldest</option>
          <option value="high">Amount High → Low</option>
          <option value="low">Amount Low → High</option>
        </select>
      </div>

      {role === 'admin' && (
        <div className="form">
          <input type="date" value={newTxn.date} className='show'
            onChange={(e) => setNewTxn({ ...newTxn, date: e.target.value })} />
          <input type="text" placeholder="Description" value={newTxn.description}
            onChange={(e) => setNewTxn({ ...newTxn, description: e.target.value })} className='show' />

          <input type="text" placeholder="Category" value={newTxn.category} className='show'
            onChange={(e) => setNewTxn({ ...newTxn, category: e.target.value })} />

          <input type="number" placeholder="Amount" value={newTxn.amount} className='show'
            onChange={(e) => setNewTxn({ ...newTxn, amount: e.target.value })} />

          <select onChange={(e) => setNewTxn({ ...newTxn, type: e.target.value })} className='show' >
            <option value="expense" className='show'>Expense</option>
            <option value="income" className='show'>Income</option>
          </select>

          <button onClick={handleAdd} className='add1'>Add</button>
        </div>
      )}

      <div className="list">
        {filteredData.map((item, index) => (
          <div key={index} className="card">
            <p>{item.date}</p>
            <p>{item.description}</p>
            <p>{item.category}</p>
            <p className={item.type === 'income' ? 'green' : 'red'}>
              ₹{item.amount}
            </p>
            <p>{item.type}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Transaction;