import { useSelector, useDispatch } from "react-redux"
import { Link } from "react-router-dom"
import CollectionCard from "./CollectionCard"
import { clearCollection } from "../redux/features/collectionSlice"

const Collection = () => {
  const dispatch = useDispatch()

  const data = useSelector(
    state => state.collection?.items || []
  )

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear the collection?")) {
      dispatch(clearCollection())
    }
  }

  return (
    <div className="min-h-screen">

      {/* Header */}
      <div className="flex items-center justify-between px-10 py-6 border-b border-gray-800">
        <Link
          to="/"
          className="px-4 py-2 text-sm font-semibold text-white rounded-md bg-lime-500 hover:bg-lime-600 transition"
        >
          ← Back
        </Link>

        <button
          onClick={handleClear}
          disabled={!data.length}
          className={`px-4 py-2 text-sm font-semibold rounded-md transition
            ${data.length
              ? "bg-rose-500 hover:bg-rose-600 text-white"
              : "bg-gray-600 text-gray-300 cursor-not-allowed"
            }`}
        >
          Clear Collection
        </button>
      </div>

      {/* Content */}
      {data.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-gray-400">
          <p className="text-lg font-medium">Your collection is empty</p>
          <Link
            to="/"
            className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
          >
            Browse items
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 px-10 py-12">
          {data.map(item => (
            <CollectionCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Collection
