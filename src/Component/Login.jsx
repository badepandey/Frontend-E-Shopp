import React , {useState}from "react";
import { Link } from "react-router-dom";
export default function Login() {

  var [data,setdata]=useState({
    username:"",
    password:""
  })
  function getdata(e){
    var name=e.target.name
    var value=e.target.value
    setdata((old)=>{
      return{
        ...old,
        [name]:value
      }
    })
  }
  function postdata(e){
    e.preventDefault()
    alert(`
    username:  ${data.username}
    password:  ${data.password}
    `)
  }
  return (
    <>
      <div
        className="hero-wrap hero-bread"
        style={{ backgroundImage: "url('assets/images/bg_6.jpg')" }}
      >
        <div className="container-fluid w-50  m-auto">
          
            
        <h5 className="bg-secondary p-1 text-center text-light ">Login Page</h5>
        <div>
          <form className="mb-2" onSubmit={postdata}>
            <label htmlFor="name" className="text-dark">User Name</label>
            <input
              type="text"
              name="username"
              id="username"
              placeholder="Enter username:"
              className="form-control" onChange={getdata}
            />
            <label htmlFor="name" className="text-dark"> Password</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Enter Password:"
              className="form-control" onChange={getdata}
            />
            <div className="m-3">
              <button  className=' btn btn-secondary w-100 btn-lg' type="submit">Login</button>
            </div>
          </form>
        
     
          </div>
          <div className="text-dark d-flex justify-content-between">
        <Link className="text-dark" to='#'>Forget password</Link>
        <Link className="text-dark" to='/sign-up'>new user?/create account</Link>
      </div>
        </div>
        
      </div>
     
      
    </>
  );
}
