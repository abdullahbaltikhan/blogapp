import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function CreateBlog() {

  const [title, setTitle] = useState();
  const [content, setContent] = useState();
  const [file, setFile] = useState(null);
  const [selectedTags, setSelectedTags] = useState([]);
  const [tags, setTags] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate()

  // console.log('selected tags ID echo', selectedTags);

  useEffect(()=>{
    axios.get('http://localhost:3000/tagsAll')
          .then(res => setTags(res.data))
          .catch(error => console.log(error))
  },[])

  const insertNewPost = (e) => {
    e.preventDefault();

    axios.post('http://localhost:3000', {
      title,
      content,
      file,
      tags: selectedTags
    },{
        headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
        }
    })
          .then(res => {

            console.log(res.data)
            navigate('/');

          })
          .catch(error => console.log(error))
  } 

  const handleCheckboxChange = (e) => {
    const tagId = e.target.value;
      // console.log(tagId);
    if (e.target.checked) {
      setSelectedTags((prev) => [...prev, tagId]);
    } else {
      setSelectedTags((prev) => prev.filter((id) => id !== tagId));
    }

  };


  return (
    <div className='container mt-5'>
      <h3 className='title'>New BLog Post</h3>
      <div className="col-md-6">
        <form onSubmit={insertNewPost}>
          <div className="form-group">
            <label htmlFor="title">Blog Title</label>
            <input type="text" name="title" className="form-control" id="email" onChange={(e) => {setTitle(e.target.value)}} placeholder="Enter title" />
          </div>
          <div className="form-group">
            <label htmlFor="password">Blog Body</label>
            <textarea className="form-control" name="content" rows={6} onChange={(e) => { setContent(e.target.value)} } ></textarea>
          </div>

            <div className="form-group tag-lists">

              { tags.map((tag) => (
              <div className="check-box">
                <input 
                type="checkbox" 
                className="form-check-input"
                value={tag._id}
                onChange={handleCheckboxChange}
                />
                <label htmlFor="formGroupExampleInput">{tag.name}</label>
              </div>
              ))
              }
            </div>

          
          
          <div className="form-group mt-3">
            <label htmlFor="file">Blog Image</label>
            <div className="custom-file">
              <input type="file" name="file" onChange={(e) => { setFile(e.target.files[0])} } className="custom-file-input" id="fileupload" />
            </div>            
          </div>

          <button type="submit" className="btn btn-primary float-right mt-3">
            New Blog Post
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreateBlog
