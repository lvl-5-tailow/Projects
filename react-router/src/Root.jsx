import { useState } from 'react'
import {Outlet} from 'react-router-dom'
import { Footer, Header } from './components/index.jsx'

//Outlet is a placeholder for the child routes
//to be rendered in the parent route component
function Root() {

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export default Root
