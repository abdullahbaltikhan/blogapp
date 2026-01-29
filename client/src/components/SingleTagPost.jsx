import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function SingleTagPost() {

    const [tagPost, setTagPost] = useState([]);
    const {id} = useParams();

    // console.log('tags post', tagPost);

    useEffect(()=>{

        const fetchTagPost = async () => {
            try {
                const res = await axios.get('http://localhost:3000/tag/'+id);
                    setTagPost(res.data);
            } catch (error) {
                console.error("Failed to fetch tag posts:", error);
              }
            };
        fetchTagPost();
    },[id])

  return (
    <div className='container mt-5'>
      <h2>{tagPost.name}</h2>

      <div className="card-list d-flex flex-wrap justify-content-center gap-3">

            { tagPost.posts?.map((post, index)=>{

            return <div className="card" key={index} style={{width: '32%'}}>
                        <div className="card-header">
                            <img src={`http://localhost:3000/public/uploads/${post.image}`} style={{width: '100%'}} alt="" />
                        </div>
                        <div className="card-body">
                        <h5 className="card-title">{post.title}</h5>
                        <h6 className="card-subtitle mb-2 text-muted">Card subtitle</h6>
                        <p className="card-text">
                            {post.content}
                        </p>
                        </div>
                        <div className="card-footer d-flex justify-content-between">
                            <div className="left-side">
                                <span>Tags:</span>
                                {post.tags?.map((tag, idx) => (
                                    <Link key={idx} className="badge bg-secondary mx-1" to={`/tag-post/${tag._id}`}>{tag.name}</Link>
                                    // <span key={idx} className="badge bg-secondary mx-1">{tag.name}</span>
                                ))}
                            </div>
                            <div className="right-side">
                                <span>Author:</span>
                                <Link className='nav-link' to={`/writer/${post.author?._id}`}>{post.author?.name || "Unknown"}</Link>
                            </div>
                        </div>
                        </div>
                }) }

                </div>



    </div>
  )
}

export default SingleTagPost
