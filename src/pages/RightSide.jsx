import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import Transaction from '../components/Transaction/Transaction';
import Dashboard from '../components/Dashboard/Dashboard'; 
import Sights from '../components/Insights/Sights';

const RightSide = () => {
    const {active, setActive} = useContext(AppContext);

  return (
    <div>
        {active === "dashboard" && <Dashboard/>}
        {active === "transaction" && <Transaction/>}
        {active === "insights" && <Sights/>}
    </div>
  )
}

export default RightSide

