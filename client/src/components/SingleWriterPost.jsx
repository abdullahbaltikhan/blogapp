import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function SingleWriterPost() {

    const [writerPost, setWriterPosat] = useState([]);
    const {id} = useParams();

    // console.log('writer posts', writerPost);

    useEffect(()=>{
        axios.get('http://localhost:3000/user/'+id)
                .then(res => {
                    setWriterPosat(res.data);
                })
                .catch(error => console.log(error))
    },[])

  return (
    <div className='container mt-5'>
      <h2>{writerPost.name}</h2>

      <div className="card-list d-flex flex-wrap justify-content-center gap-3">

            { writerPost.posts?.map((post, index)=>{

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
                                    <Link className="badge bg-secondary mx-1" to={`/tag-post/${tag._id}`} key={idx}>{tag.name}</Link>
                                    // <span key={idx} className="badge bg-secondary mx-1">{tag.name}</span>
                                ))}
                            </div>
                            {/* <div className="right-side">
                                <span>Author:  {post.author?.name || "Unknown"} </span>
                            </div> */}
                        </div>
                    </div>
                }) }

                </div>



    </div>
  )
}

export default SingleWriterPost