import React from 'react'   
import Linegraph from '../charts/Linegraph'
import './Dashboard.css'
import Piechart from '../charts/Piechart'
import Cashflow from '../cashflow/Cashflow'
import information from '../../assets/information.png'
import bell from '../../assets/bell.png'

const Dashboard = () => {
  return ( 
    <div className='dashboard'>
      <div className='th1'>
        <div>
          <h2>Dashboard</h2>
          <p>Make your finance with ease -- track expenses, investments, and net worth</p>
        </div>
        <div className='th2'>
            <input type='text' placeholder='Search...' className='search'/>
            <img src={information} alt='information' className='info3'/> 
            <img src={bell} alt='information' className='info4'/>
        </div>
      </div>
      <div className='chart1'>
        <br/>
        <div className='graph5'>
          <Linegraph />
          <Piechart /> 
        </div>
      </div>
      <Cashflow/>
    </div>

  )
}

export default Dashboard


