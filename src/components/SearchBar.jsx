import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'
const SearchBar = () => {
    const [text,setText]=useState('')


    const dispatch=useDispatch()

    const submitHandler=(e)=>{
        e.preventDefault()
        dispatch(setQuery(text))
        setText('')

    }
  return (
    <div>
        <form onSubmit={submitHandler} className='flex p-10 bg-gray-900 gap-5 p-10'>

            <input type="text" value={text} required className='border w-full px-4 py-2 text-xl rounded-md outline-none' placeholder='Search anything' onChange={(e)=>setText(e.target.value)} />
            <button className='active:scale-95 border px-4 py-2 text-xl rounded-md outline-none  cursor-pointer'>Search</button>
        </form>
    </div>
  )
}

export default SearchBar