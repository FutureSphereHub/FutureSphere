import React from 'react'
import {BrowserRouter as Router, Routes ,  Route} from 'react-router-dom'
import HomePage from './pages/HomePage'
import { Footer } from './pages/HomePage/Section/Footer'
import { Navbar } from './components/navbar'
import { Contact } from './pages/HomePage/Section/Contact'
import { DigitalSkill } from './pages/DigitalSkill'
import { OfficeSpace } from './pages/OfficeSpace'
import NotFound from './pages/Notfound'
import MsmeDigitalisation from './pages/MsmeDigitilasation'
import StartupIncubation from './pages/StartupIncubation'
import { ToastContainer } from "react-toastify"




export const RouteLib:React.FC = () => {
  return (
   <Router>
    <Navbar />
      <ToastContainer
        position="top-right"
        autoClose={3000} 
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
     <Routes>
        <Route path='/' element={<HomePage />}  />
        <Route path='/office-space' element={<OfficeSpace />}  />
        <Route path='/digital-skill' element={<DigitalSkill />}  />
        <Route path='/msme-digital' element={<MsmeDigitalisation />} />
         <Route path='/startup-incubation' element={<StartupIncubation />} />
        <Route path='*' element={<NotFound />} />
     </Routes>
      <Contact />
  <Footer />
   </Router>
  )
}
