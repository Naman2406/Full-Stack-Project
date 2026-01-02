import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HelloWorld from './HelloWorld'
import ListEmployeeComponents from './components/ListEmployeeComponents'
import FooterComponent from './components/FooterComponent'
import HeaderComponent from './components/HeaderComponent'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import EmployeeComponent from './components/EmployeeComponent'

// Testing git commit
// removing and testing 
//testing 2
function App() {

  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          {/* http://localhost:3000 */}
          <Route path='/' element = {<ListEmployeeComponents/>}></Route> 
          <Route path='/employees' element= {<ListEmployeeComponents/>}></Route>
          {/* http://localhost:3000/add-employee   */}
          <Route path='/add-employee' element = {<EmployeeComponent />}></Route>

          {/* http://localhost:3000/edit-employee/{employee id}   */}
          <Route path='/edit-employee/:id' element = {<EmployeeComponent />}></Route>
        </Routes>
        <FooterComponent />
        </BrowserRouter>

    </>
  )
}

export default App
