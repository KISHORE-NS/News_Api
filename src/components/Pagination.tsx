
interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void
}

function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {

    if (totalPages <= 1) {
        return null;
    }

    return (
        <nav className="mt-4 mb-5">
            <ul className='pagination justify-content-center'>
                <li className={`page-item ${currentPage == 1 ? "disabled" : ''}`}>

                    <button className="page-link"
                        onClick={() => onPageChange(currentPage - 1)}
                    >previous</button>
                </li>

                {Array.from(
                    { length: Math.min(totalPages, 5) },
                    (_, index) => index + 1
                ).map((page) => (
                    <li key={page}
                        className={`page-item ${currentPage === page ? "active" : ""
                            }`}
                    >

                        <button className="page-link"
                            onClick={() => onPageChange(page)} >{page}</button>

                    </li>
                ))}

                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""
                        }`}
                    >    
 
                    <button
                        className="page-link"
                        onClick={() => onPageChange(currentPage + 1)}
                    >
                        Next
                    </button>
                </li>


            </ul>
        </nav>
    )
}

export default Pagination