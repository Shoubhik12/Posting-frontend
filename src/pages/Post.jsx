import { useEffect, useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import useFetch from '../useFetch'
import { useParams } from 'react-router'


function Post() {

  const [post,setPost] = useState({
     title:"",
     companyName:"",
     location:"",
     salary:0,
     jobType:"",
     description:"",
     qualifications:[]
  })

  const types = ["Full-time(On-site)","Part-time(On-site)","Full-time(Remote)","Part-time(Remote)"]


  const handleData = (event)=>{
     const {name,value} = event.target

     setPost((prev)=>({
        ...prev,
        [name]:name === "salary" ? Number(value) : value

     }))
  }

  const handleForm = async (event) => {
    event.preventDefault()
    console.log(post)
     try {
        const response = await fetch("https://posting-backend.vercel.app/post",{
            method:"POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(post)
        })

        if(!response.ok){
            throw "Post not created"
        }
     } catch (error) {
        console.log(error)
     }
  }

  const handleQualifications = (e) => {
    const values = e.target.value.split(",").map(t => t.trim())
    setPost(prev => ({ ...prev, qualifications: values }))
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
            <h1>Post a Job</h1>
            <form  onSubmit={handleForm} >
                <label htmlFor="title">Job Title:</label>
                <input type="text" name='title'  value={post.title} onChange={handleData} className='form-control py-2' />
                <label htmlFor="companyName">Company Name:</label>
                <input type="text" name='companyName' value={post.companyName} onChange={handleData} className='form-control py-2' />
                <label htmlFor="location">Location:</label>
                <input type="text" name='location' value={post.location} onChange={handleData} className='form-control py-2' />
                <label htmlFor="salary">Salary:</label>
                <input type="text" name='salary' value={post.salary} onChange={handleData} className='form-control py-2' />
                <label htmlFor="jobType">Job Type:</label>
                <select name="jobType" className='form-select' onChange={handleData} >
                     {
                        types.map(ty=><option value={ty} >{ty}</option>)
                     }
                </select>
                <label htmlFor="description">Description:</label>
                <textarea name="description" value={post.description} onChange={handleData} className='form-control py-2' ></textarea>
                <label htmlFor="qualifications">Qualifications:</label>
                <textarea name="qualifications" value={post.qualifications.join(", ")} onChange={handleQualifications}  className='form-control py-2'></textarea>
                <button type='submit' className='btn btn-primary my-2'>Submit</button>
            </form>
      </main>
    </>
  )
}

export default Post
