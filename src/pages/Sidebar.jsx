import React, { useContext, useEffect } from 'react'
import './Sidebar.css'
import rocket from '../assets/rocket.png'
import dashboard from '../assets/dashboard.png'
import transaction from '../assets/transaction.png'
import { AppContext } from '../context/AppContext' 
import photo from '../assets/photo.jpg' 
import Insights from '../assets/Insights.png'
import darkmode from '../assets/darkmode.png'

const Sidebar = () => {
    const {active, setActive, showDarkMode, setShowDarkMode} = useContext(AppContext);

    const changeMode = () => {
        setShowDarkMode(!showDarkMode);
        console.log('clicked');
    }
    useEffect(() => {
        document.body.classList.toggle('dark-mode');
    }, [showDarkMode])
    
  return (
    <div className='m1'>
        <div className='m2'>
            <img src={rocket} alt='logo' className='rocket'/> 
            <div className='t1'>
                <p className='t2'>Spendly</p>
                <p>Your financial companion</p>
            </div>
        </div>

        <div className="m4" onClick={() => {setActive("dashboard")}}>
            <img src={dashboard} alt='dashboard' className='img1'/>
            <p className='p1'>Dashboard</p>
        </div>
        <div className="m4" onClick={() => setActive("transaction")}>
            <img src={transaction} alt='transaction' className='img1'/>
            <p className='p1'>Transaction</p>
        </div>

        <div className="m4" onClick={() => setActive("insights")}>
            <img src={Insights} alt='Insights' className='img1'/>
            <p className='p1'>Insights</p>
        </div> 
        <img src={darkmode} className='mode' onClick={changeMode}/> 
        <div className='l1'>
            <img src={photo} alt='dashboard' className='img5'/>
            <div className='l2'>
                <p className='p4'>Aman Singh</p>
                <p className='p5'>amansingh17740@gmail.com</p>
            </div>
        </div>

    </div>
  )
}

export default Sidebar

