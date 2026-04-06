import './App.css';
import { useContext } from 'react';
import { AppContext } from './context/AppContext';
import Sidebar from './pages/Sidebar';
import RightSide from './pages/RightSide';

function App() {
  return (
    <div className="App">
      <div className='leftside'>
        <Sidebar />
      </div>
      <div className='rightside'>
        <RightSide/>
      </div>
    </div>
  );
}

export default App;

