import React, { useContext, useState } from 'react'
import axios from 'axios';
import { AuthContext } from '../context/authContext';
import { useNavigate } from 'react-router-dom';

function SignIn() {
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
   const{setIsAuthenticated} = useContext(AuthContext)
   const navigate = useNavigate()
    const signin = (e) =>{
        e.preventDefault();
        axios.post('http://localhost:3000/login', {email, password})
                .then(res => {
                  console.log(res.data.user.name)
                  const token = res.data.token;
                  const username = res.data.user.name;
                  const userid = res.data.user._id;
                  localStorage.setItem("token", token);
                  localStorage.setItem("username", username);
                  localStorage.setItem("userid", userid);
                  setIsAuthenticated(true);
                  // console.log(userid)
                  navigate('/')
                })
                .catch(error => console.log(error))
      }

  return (
    <div className='container mt-5'>
      <h1 className='text-center'>Sign in page</h1>
      <div className="col-md-6 m-auto mt-3">
        <form onSubmit={signin}>
          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input type="email" name="email" className="form-control" id="email" onChange={(e) => { setEmail(e.target.value) }} placeholder="Enter email" />
            <small id="emailHelp" className="form-text text-muted">
              Email that you have used while registration.
            </small>
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" name="password" className="form-control" id="password" onChange={(e) =>{setPassword(e.target.value)}} placeholder="Password" />
          </div>
          <div className="form-check">
            <input type="checkbox" name="checkbox" className="form-check-input" id="remember" />
            <label className="form-check-label" htmlFor="remember">
              Remember me
            </label>
          </div>
          <button type="submit" className="btn btn-primary float-right mt-2">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default SignIn
