import { useEffect, useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import useFetch from '../useFetch'
import { useParams } from 'react-router'


function Details() {

  const [post,setPost] = useState({})
  const id = useParams()

  const {data,loading,error} = useFetch("https://posting-backend.vercel.app/post")
  
  useEffect(()=>{


    if(!loading && data.length>0){
       const newPost = data.find(dt=>dt._id==id.id)
       setPost(newPost)
       console.log(post)
    }
  },[data])

  

  return (
    <>
      <header>
          <nav className="navbar navbar-expand-lg bg-primary ">
          <div className="container-fluid text-white ps-4">
          <a className="navbar-brand text-white ps-4" href="/">Intern House</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
             <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav">
           <a className="nav-link text-white " href="/">Job Postings</a>
           <a className="nav-link text-white " href="/post">Post a Job</a>
         </div>
        </div>
      </div>
     </nav>
      </header>
      <main className='py-4 px-4 container'>
            <h1>{post.title}</h1>
            <div className='card px-2 py-4' >
                 <p><strong>Company Name:</strong> {post.companyName}</p>
                 <p><strong>Location:</strong> {post.location}</p>
                 <p><strong>Salary:</strong> {post.salary}</p>
                 <p><strong>Job type:</strong> {post.jobType}</p>
                 <p><strong>Description:</strong> {post.description}</p>
                 <p><strong>Qualifications:</strong> <ol>{post.qualifications?.map(pt=><li>{pt}</li>)}</ol></p>
            </div>
      </main>
    </>
  )
}

export default Details
