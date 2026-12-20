import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import NewsCard from "./components/NewsCard";
import Pagination from "./components/Pagination";

import type { Article, NewsResponse } from "./types/news";

function App() {

  const [article, setArticle] = useState<Article[]>([]);

  const [searchQuery, setSearchQuery] = useState("tesla");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState('');

  const [currentPage, setCurrentPage] = useState(1);

  const [totalResults, setTotalResults] = useState(0);

  const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
 

  const pageSize = 9;

  const totalPages = Math.ceil(totalResults / pageSize);

  useEffect(() => {
    fetchNews();
  }, [searchQuery, currentPage]);

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError('');

      const from = new Date();
      from.setDate(from.getDate() - 25);
      const fromDate = [
        from.getFullYear(),
        String(from.getMonth() + 1).padStart(2, "0"),
        String(from.getDate()).padStart(2, "0"),
      ].join("-");

      const url =
        `https://newsapi.org/v2/everything` +
        `?q=${encodeURIComponent(searchQuery)}` +
        `&from=${fromDate}` +
        `&sortBy=publishedAt` +
        `&language=en` +
        `&pageSize=${pageSize}` +
        `&page=${currentPage}` +
        `&apiKey=${API_KEY}`; 

      const response = await fetch(url);

      if (!response.ok) {

        throw new Error(
          `${response.status}`
        );
      }

      const data: NewsResponse = await response.json();

      if (data.status !== "ok") {

        throw new Error(
          "News API returned an error"
        );
      }

      setArticle(data.articles);

      setTotalResults(
        Math.min(data.totalResults, 45)
      );
    }
    catch (error) {
      console.log(error);


      setError(
        
          error instanceof Error ? error.message : "Unable to load news.Please check your API key or try again."
      )

      setArticle([]);
    }
    finally {

      setLoading(false)
    }
  };

  const handleSearch=(query:string)=>{
    setCurrentPage(1);
    setSearchQuery(query)
  }

  const handleCategoryChange = (category:string)=>{
    setSearchQuery(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page:number)=>{

    setCurrentPage(page);
    window.scrollTo({
      top:0,
      behavior:"smooth"
    });


  };


  return(

    <>
    
    <Navbar oCC={handleCategoryChange}/>

    <main>

      {/* hero section */}

      <section className="bg-light py-5">
        <div className="container">
          <div className="text-center">
            <h1 className="fw-bold display-5">Latest News</h1>
            <p className="lead text-muted">Search and Explore news from around the world</p>
          </div>
          <div className='row justify-content-center'>
              <div className="col-8 ">
              <SearchBar onSearch={handleSearch}/>
          </div>
          </div>
          
        </div>
      </section>

      {/* News section */}
      <section className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-fold text-capitalize">
              {searchQuery}News
            </h2>

            <p className="text-muted">Latest articles about{""}
              <strong>
                {searchQuery}
              </strong>
            </p>
          </div>
        </div>

        {/* loading */}

        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">
                Loading...
              </span>
            </div>
            <p className="mt-3">
              Loading Latest News...
            </p>
          </div>
        )}

        {/* Error */}

        {!loading && error && (
          <div className="alert alert-danger text-center" role="alert">
            <h5>something went wrong</h5>
            <p className="mb-0">{error}</p>
          </div>
        )}

        {/* no results */}

        {!loading && !error && article.length===0 && (
            <div className="alert alert-warning text-center">
              No news article found.
            </div>
        )}

        {/* News card */}

        {!loading && !error && article.length>0 &&(
          <>
          <div className="row">
            {article.map(
              (article,index)=>(
                <NewsCard key={`${article.url} - ${index}`}
                article={article}/>
              )
            )}
          </div>

          <Pagination currentPage={currentPage} 
          totalPages={totalPages} 
          onPageChange={handlePageChange}/>

          </>
        )}
      </section>
    </main>

    <footer className="bg-dark text-white py-5">
      <div className="container text-center">
        <p className="mb-1">NewsHub</p>
        <small className="text-secondary">
          Built with react + typescript + bootstrap
        </small>
      </div>
    </footer>



    </>
  )
}

export default App