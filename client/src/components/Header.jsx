import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AuthContext } from '../context/authContext'

function Header() {
  const { isAuthenticated, userName } = useContext(AuthContext);
   console.log('when login user name:', userName)
  return (
    <div className='top-header-sec'>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
        <NavLink className="navbar-brand" to="/#">
          Navbar
        </NavLink>
        <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
              <div className="collapse navbar-collapse justify-content-between" id="navbarText">
                <ul className="navbar-nav mr-auto">
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/">
                      Home
                    </NavLink> 
                  </li>

                </ul>
                <ul className="navbar-nav right-side-nav mr-auto gap-2">
                    {!isAuthenticated && (
                      <>
                    <li className="nav-item">
                        <NavLink className="btn btn-outline-info my-2 my-sm-0" to="/signin">
                            Login
                        </NavLink>
                    </li>
                    <li className="nav-item ml-2">
                        <NavLink className="btn btn-outline-info my-2 my-sm-0" to="/signup">
                          Register
                        </NavLink>
                    </li>
                    </>
                    )}
                  {isAuthenticated && (
                      <>
                    <li className="nav-item">
                      <div class="btn-group">
                        <button
                          class="btn btn-secondary dropdown-toggle "
                          type="button"
                          id="triggerId"
                          data-bs-toggle="dropdown"
                          aria-haspopup="true"
                          aria-expanded="false"
                        >
                           { userName || "Profile"}
                        </button>
                        <div
                          class="dropdown-menu dropdown-menu-start"
                          aria-labelledby="triggerId"
                        >
                          <Link class="dropdown-item" to={'/profile'}>Profile</Link>
                          <a class="dropdown-item" href="#">Disabled action</a>
                          <h6 class="dropdown-header">Section header</h6>
                          <a class="dropdown-item" href="#">Action</a>
                          <div class="dropdown-divider"></div>
                          <a class="dropdown-item" href="#">After divider action</a>
                        </div>
                      </div>
                    </li>
                    <li className="nav-item">
                        <button type='submit' className='btn btn-outline-info my-2 my-sm-0' onClick={()=>{ 
                          localStorage.removeItem('token')
                          localStorage.removeItem('username')
                          window.location.reload(); 
                          }}>Log Out</button>
                    </li>
                    </>
                    )}
                </ul>                
              </div>
              </div>
            </nav>
    </div>
  )
}

export default Header
