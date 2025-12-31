import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { addCollection,addedToast } from '../redux/features/collectionSlice'

const ResultCard = ({ item }) => {
  const dispatch=useDispatch()

  const addToCollection=(item)=>{
      dispatch(addedToast())
      dispatch(addCollection(item))
      // const oldData=JSON.parse(localStorage.getItem("collection")) || []
      // const newData=[...oldData,item]

      // localStorage.setItem("collection",JSON.stringify(newData))
      // console.log(newData)


  }
  return (
    <div className="bg-white rounded w-[18vw] h-[22rem] overflow-hidden relative">

      {/* Media */}
      <a href={item.url} target="_self" className="block h-full w-full relative">

        {item.type === 'photo' && (
          <img
            className="h-full w-full object-cover"
            src={item.src}
            alt={item.title}
          />
        )}

        {item.type === 'video' && (
          <video
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            src={item.src}
          />
        )}

        {item.type === 'gif' && (
          <img
            className="h-full w-full object-cover"
            src={item.src}
            alt={item.title}
          />
        )}

      </a>
        {/* Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end">

          {/* Gradient */}
          <div className="bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3">

            <h1 className="text-white text-sm font-semibold mb-2 line-clamp-2">
              {item.title}
            </h1>

            <button onClick={()=>addToCollection(item)} className="bg-white/90 hover:bg-white cursor-pointer text-black px-3 py-1 rounded text-xs font-medium transition">
              Save
            </button>

          </div>
        </div>

    </div>
  )
}

export default ResultCard
