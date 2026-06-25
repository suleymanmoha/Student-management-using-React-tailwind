import { useState,useEffect } from "react"

const SearchBar = ({onSearch}) => {
  const [search,setSearch] = useState("")
  useEffect(()=>{
    if (typeof onSearch === 'function') onSearch(search);
  },[search, onSearch]);
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h1 className="text-2xl text-center font-bold mb-4">Search Students</h1>
        <div className="grid grid-cols-1 gap-4">
        <input
            type="text"
            value={search}
            onChange={(e)=> setSearch(e.target.value)}
            placeholder=" search student"
            className="p-2 border rounded-md"
            />
      
    </div>
    </div>
    
  )
}

export default SearchBar
