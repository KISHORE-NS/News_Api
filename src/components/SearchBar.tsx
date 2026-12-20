
import { useState } from "react";

interface SearchBarProps{
    onSearch:(query:string)=>void
}

function SearchBar({onSearch}:SearchBarProps){

    const [query,setQuery]= useState("");

    const handleSubmit=(e:React.FormEvent)=>{

        e.preventDefault();

        if(query.trim()===''){
            return;
        }

        onSearch(query);
    }

    return(

        <form onSubmit={handleSubmit} className="mb-4">
            <div className="input-group">

                <input type="text" 
                className="form-control" 
                placeholder="search news..."
                value={query}
                onChange={(e)=>setQuery(e.target.value)}
                />

                <button className="btn btn-primary" type="submit">Search</button>
            </div>

        </form>
    )
}

export default SearchBar