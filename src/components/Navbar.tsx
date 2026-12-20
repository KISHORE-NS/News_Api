
interface Navbarprops{
    oCC:(category:string)=>void;
}

function Navbar({oCC}:Navbarprops){

    const categories=[
        "tesla",
        "technology",
        "science",
        "buisness",
        "sports",
        "health"
    ];

    return(
        <>
        
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

            <div className="container">

                <a className="navbar-brand fw-bold" >NewsClub</a>

                <button className="navbar-toggler"
                type="button"
                data-bs-toggle='collapse'
                data-bs-target='#navmenu'
                >
                    <span className="navbar-toggler-icon"></span>
                </button>


                <div className="collapse navbar-collapse" id="navmenu">

                    <ul className="navbar-nav ms-auto">

                            {categories.map((category)=>(

                                <li className="nav-item" key={category}>

                                    <button className="nav-link btn btn-link text-capitalize"
                                    onClick={()=>oCC(category)}>
                                        {category}
                                    </button>
                                </li>
                            ))}
                    </ul>

                </div>

            </div>





        </nav>

        </>
    )


}

export default Navbar