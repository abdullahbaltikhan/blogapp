import React from 'react'
import AllPosts from './AllPosts'
import UserDashboard from './UserDashboard'
import UserPostComments from './UserPostComments'
import CreateBlog from './CreateBlog'


export default function UserProfileContent({activation, setActivation}) {
  return (
    <>
    {activation === 'dashboard' && <UserDashboard /> }
    {activation === 'listpost' && <AllPosts /> }
    {activation === 'newpost' && <CreateBlog /> }
    {activation === 'commentsposts' && <UserPostComments /> }    
    </>
  )
}
