import { useState } from 'react'
import './App.css'
import { Route, Router, Routes } from 'react-router-dom'
import Home from './components/Home'
import CreateBlog from './components/CreateBlog'
import Header from './components/Header'
import SignIn from './components/SignIn'
import SignUp from './components/SignUp'
import SingleTagPost from './components/SingleTagPost'
import SingleWriterPouser from './components/SingleWriterPost'
import ProtectedRoute from './components/ProtectedRoute'
import UserProfile from './components/UserProfile'
import AdminDashboard from './components/AdminDashboard'
import '@fortawesome/react-fontawesome'

function App() {

  return (
    <>
    <Header />
    <Routes>      
      <Route path='/' element={<Home />}></Route>
      <Route path='/create' element={
        <ProtectedRoute>
          <CreateBlog />
        </ProtectedRoute>
        }></Route>
      <Route path='/profile' element={
        <ProtectedRoute>
          <UserProfile />
        </ProtectedRoute>
        }></Route>
      <Route path='/admin-dashboard' element={
        <ProtectedRoute>
          <AdminDashboard />
        </ProtectedRoute>
        }></Route>
      <Route path='/profile' element={
        <ProtectedRoute>
          <UserProfile />
        </ProtectedRoute>
        }></Route>
      <Route path='/signin' element={<SignIn />}></Route>
      <Route path='/signup' element={<SignUp />}></Route>
      <Route path='/tag-post/:id' element={<SingleTagPost />}></Route>
      <Route path='/writer/:id' element={<SingleWriterPouser />}></Route>
    </Routes>
    </>
  )
}

export default App
