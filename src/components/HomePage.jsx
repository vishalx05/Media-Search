import React from 'react'
import ResultGrid from './ResultGrid'
import SearchBar from './SearchBar'
import Tabs from './Tabs'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
const HomePage = () => {
      const { query } = useSelector(
    (store) => store.search
  );

  return (
    <div>
        <div className='py-6 px-10 text-white flex justify-between bg-blue-900 '>
           <h1 className='font-semibold text-2xl'> Media Search</h1>
           <div>
               <Link to="/collection" className='bg-green-500 active:scale-95 text-white font-semibold px-4 py-2 rounded-md ' >Collection</Link>
           </div>
        </div>
        <SearchBar />

{
    query !='' ? <div>
     <Tabs />
      <ResultGrid />

    </div> : ''
}

    </div>
  )
}

export default HomePage