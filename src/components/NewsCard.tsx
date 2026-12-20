import heroimg from '../assets/Gemini_Generated_Image.png'
import type { Article } from '../types/news';

interface NewsCardProps {
    article: Article
}

function NewsCard({ article }: NewsCardProps) {

    const formattedDate = new Date(
        article.publishedAt).toLocaleString();

    return (

        <div className='col-lg-4 col-md-6 mb-4'>
            <div className="card h-100 shadow-sm">


                <img
                    src={article.urlToImage || heroimg}
                    className="card-img-top"
                    title={article.title}
                    alt={article.title}
                    style={{
                        height: "220px",
                        objectFit: "cover"
                    }}
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = heroimg;
                    }}
                />










                {/* {article.urlToImage ? (


                        <img src={article.urlToImage}
                        className="card-img-top"
                        title={article.title}
                        style={{
                            height:"220px",
                            objectFit:"cover"
                        }}

                         />
                    ) : (

                        <img src={heroimg}
                        className="card-img-top"
                        title={article.title}
                        style={{
                            height:"220px",
                            objectFit:"cover"
                        }}/>

                        
                    )    
                } */}


                <div className='card-body d-flex flex-column'>

                    <small className='text-primary fw-bold mb-2'>{article.source.name}</small>

                    <h5 className="card-title">
                        {article.title}
                    </h5>

                    <p className="text-muted small">
                        {formattedDate}
                    </p>

                    <p className="card-text">
                        {article.description ?
                            article.description : " Description Not Available."}
                    </p>

                    <div className="mt-auto">
                        <a href={article.url}
                            target="_blank"
                            className="btn btn-primary w-100"
                            rel="noopener noreferrer"
                        >
                            Read Full Article →
                        </a>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default NewsCard

