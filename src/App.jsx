import { useEffect, useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import useFetch from './useFetch'


function App() {

  const [posts,setPost] = useState([])


  const {data,loading,error} = useFetch("https://posting-backend.vercel.app/post")
  
  useEffect(()=>{
    if(!loading && data.length>0){
       setPost(data)
    }
  },[data])

  const handleSearch=(value)=>{
     let earlierposts  = posts
     const newPosts = value? posts.filter(pt=>pt.title.includes(value)): earlierposts
     setPost(newPosts)
  }

  const handleDelete = async(id)=>{
     try {
        const response = await fetch(`https://posting-backend.vercel.app/post/${id}`,{
          method:"Delete"
        })
        
        if(!response.ok){
           throw "Post is not deleted."
        }

        window.location.reload()
     } catch (error) {
         throw error
     }
  }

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
             <input type="text" className='form-control' placeholder='Search by job title...'  onChange={(event)=>handleSearch(event.target.value)}  />
             <h1 className='pt-2'>All Jobs</h1>
             {!loading && data.length>0 && <div className='row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4'  >
                 {
                    posts.map(pt=><div className='col'>
                      <div className='card px-4 h-100 py-4 my-4'>
                            <h3>{pt.title}</h3>
                            <p><strong>Company Name:</strong> {pt.companyName}</p>
                            <p><strong>Location:</strong> {pt.location}</p>
                            <p><strong>Job Type:</strong> {pt.jobType}</p>
                            <div className='d-flex flex-column flex-sm-row gap-2'>
                                 <a className='btn btn-primary'  href={`/details/${pt._id}`} >See Details</a>
                                 <button className='btn btn-danger' onClick={()=>handleDelete(pt._id)} >Delete</button>
                            </div>
                      </div>
                    </div>)
                 } 
             </div>}
      </main>
    </>
  )
}

export default App
