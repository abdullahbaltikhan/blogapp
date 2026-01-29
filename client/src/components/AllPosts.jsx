import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/authContext";
import axios from "axios";

function AllPosts() {

  const [userposts, setUserposts] = useState([]);
  // const {id} = useParams();

  
  const { userName, userid } = useContext(AuthContext);
  // console.log('writer posts', writerPost);
  console.log('user all posts', userposts);

  useEffect(()=>{
      axios.get('http://localhost:3000/user/'+userid)
              .then(res => {
                setUserposts(res.data);
              })
              .catch(error => console.log(error))
  },[])



  return (
    <div className="profile-content">
      <div className="chartjs-size-monitor">
        <div className="chartjs-size-monitor-expand">
          <div className=""></div>
        </div>
        <div className="chartjs-size-monitor-shrink">
          <div className=""></div>
        </div>
      </div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">User Profile</h1>
        <div className="btn-toolbar mb-2 mb-md-0">
          <div className="btn-group me-2">
            <button type="button" className="btn btn-sm btn-outline-secondary">
              Share
            </button>
            <button type="button" className="btn btn-sm btn-outline-secondary">
              Export
            </button>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary dropdown-toggle"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="feather feather-calendar"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            This week
          </button>
        </div>
      </div>

      {/* <h2>All Post By </h2> */}
      <div className="table-responsive">
        <table className="table table-striped table-sm">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Header</th>
              <th scope="col">Header</th>
              <th scope="col">Header</th>
              <th scope="col">Header</th>
            </tr>
          </thead>
          <tbody>
            {/* {userposts.map((userpost, index)=>{
              return <tr> */}
              <tr>
                        <td>1,001</td>
                        <td>Title</td>
                        <td>data</td>
                        <td>placeholder</td>
                        <td>text</td>
                      </tr>
            {/* })} */}
          
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AllPosts;
