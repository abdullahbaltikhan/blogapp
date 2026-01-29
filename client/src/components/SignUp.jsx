import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
function SignUp() {

const [name, setName] = useState();
const [email, setEmail] = useState();
const [password, setPassword] = useState();
const navigate = useNavigate()
const onSubmit = (e) => {
    e.preventDefault();
    console.log(name, email, password);

    axios.post('http://localhost:3000/register', {name, email, password})
            .then(res => {
                console.log(res.data)
                navigate('/signin')
            })
            .catch(error => console.log(error))
    }

  return (
    <div className='container mt-5'>
      <h1 className='text-center'>Sign up page</h1>

        <div className="col-md-6 m-auto">
          <form onSubmit={onSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" name="name" className="form-control" id="name" onChange={(e) =>{ setName(e.target.value) }} placeholder="Enter full name" />
              <small id="emailHelp" className="form-text text-muted">
                We'll never share your email with anyone else.
              </small>
            </div>
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input type="email" name="email" className="form-control" id="email" onChange={(e) =>{ setEmail(e.target.value) }} placeholder="Enter email" />
              <small id="emailHelp" className="form-text text-muted">
                We'll never share your email with anyone else.
              </small>
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input type="password" name="password" className="form-control" id="password" onChange={(e) =>{ setPassword(e.target.value) }} placeholder="Password" />
            </div>
            <button type="submit" className="btn btn-primary float-right mt-2">
              Register
            </button>
          </form>
        </div>

    </div>
  )
}

export default SignUp
