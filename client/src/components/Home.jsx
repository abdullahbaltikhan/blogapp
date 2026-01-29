import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/authContext';

function Home() {

    const [data, setData] = useState([]);
    const [sendReqToFriend, setSendReqToFriend] = useState();
    // console.log(data)
    
    const { isAuthenticated, userid } = useContext(AuthContext);
    const id = userid;

    useEffect(()=>{

     axios.get('http://localhost:3000/')
            .then(res => {
                setData(res.data);
            })
            .catch(error => console.log(error))   
    },[])

    const submitFreq = async () => {
        try {
            const targetId = sendReqToFriend;
            alert(targetId);
            // const senderId = id; // Logged-in user ID

          if (!targetId) {
            alert("Target user not found!");
            return;
          }

          const res = await axios.post("http://localhost:3000/send-friend-request", {id, targetId});
          console.log(res.data);
          alert(res.data.message);

        } catch (error) {
          console.error(error);
          alert("Failed to send request");
        }
    };
    

// const submitFreq = (e)=>{
//     e.preventDefault()
//     alert(id);
// }

  return (
    <div className='container mt-5'>

      <div className="card-list d-flex flex-wrap justify-content-between gap-3">

        { data.map((post, index)=>{

        return <div className="card" key={index} style={{width: '32%'}}>
                    <div className="card-header">
                        <img src={`http://localhost:3000/public/uploads/${post.image}`} style={{width: '100%'}} alt="" />
                    </div>
                    <div className="card-body">
                    <h5 className="card-title">{post.title}</h5>
                    {/* <h6 className="card-subtitle mb-2 text-muted">Card subtitle</h6> */}
                    <span className='author-name'>  
                        <NavLink className="nav-link" to={`/writer/${post.author?._id}`}>
                        Author:  {post.author?.name || "Unknown"} 
                        </NavLink>

                        </span>
                    <p className="card-text">
                        {post.content}
                    </p>
                    <div className="tag-list d-flex gap-2">                            
                        {post.tags.map((tag, index)=>{
                            
                            return (
                                <NavLink className="nav-link badge bg-secondary mx-1" to={`/tag-post/${tag._id}`}>
                                    {tag.name}
                                </NavLink>
                            )
                            })
                            }
                        </div>
                    </div>
                    <div className="card-footer d-flex justify-content-between">
                        <div className="left-side d-flex gap-2">
                            <button type='submit' className='btn btn-primary'>Like</button>
                            <button type='submit' className='btn btn-danger'>Dislike</button>
                        </div>
                        {isAuthenticated && (                        
                            <div className="right-side">

                                <span className='friend-req-send'>
                                    <form onSubmit={(e) => { 
                                                        e.preventDefault(); 
                                                        setSendReqToFriend(post.author?._id);
                                                        submitFreq(); 
                                                    }}>                                        
                                        <button type="submit" className="btn btn-outline">Add Friend Req</button>
                                    </form>
                                </span>


                                    {/* <span className="friend-req-send">
                                    {user.sentRequests?.includes(post.author?._id) ? (
                                        <button className="btn btn-secondary" disabled>Req Sent</button>
                                    ) : user.receivedRequests?.includes(post.author?._id) ? (
                                        <button
                                        className="btn btn-success"
                                        onClick={() => acceptReq(post.author?._id)}
                                        >
                                        Accept Req
                                        </button>
                                    ) : user.friends?.includes(post.author?._id) ? (
                                        <button className="btn btn-success" disabled>Friends</button>
                                    ) : (
                                        <form
                                        onSubmit={(e) => {
                                            e.preventDefault();
                                            sendReq(post.author?._id);
                                            submitFreq(); 
                                        }}
                                        >
                                        <button type="submit" className="btn btn-outline">
                                            Add Friend Req
                                        </button>
                                        </form>
                                    )}
                                    </span> */}


                            </div>



                        )}
                    </div>
                </div>
        }) }

      </div>

    </div>
  )
}

export default Home
