import React from 'react'
  import { ToastContainer, toast } from 'react-toastify';
import {Routes,Route} from 'react-router-dom'
import HomePage from './components/HomePage'
import Collection from './components/Collection';
const App = () => {

  return (
    <div className='text-white min-h-screen bg-gray-950  w-full'>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/collection' element={<Collection/>} />
      </Routes>
<ToastContainer />
</div>
  )
}

export default App