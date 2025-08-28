import React from 'react'
import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Na_b from './Project2/Na_b'
import Sli_der from './Project2/Sli_der'
import About_us from './Project2/About_us'
import Our_team from './Project2/Our_team'
import Best_ser from './Project2/Best_ser'
import Content_us from './Project2/Content_us'

function App() {

  return (
    //fragments
    <>
    <BrowserRouter>
    <Na_b/>
    <Routes>
      <Route path='/' element = {<Sli_der/>} />
      <Route path='/about' element = {<About_us/>} />
      <Route path='/services' element = {<Best_ser/>} />
      <Route path='/team' element = {<Our_team/>} />
      <Route path='/contact' element = {<Content_us/>} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
