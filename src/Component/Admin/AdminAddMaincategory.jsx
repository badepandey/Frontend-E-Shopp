import React,{useState} from 'react'
import LeftNav from './LeftNav'
import {  useNavigate } from 'react-router-dom'
export default function AdminAddMaincategory() {
    var[name,setname]=useState("")
    var navigate=useNavigate()

    function getdata(e){
        setname(e.target.value)
    }
    function postdata(e){
        e.preventDefault()
        alert("name:"+name)
        navigate("/admin-maincategories")
    }
  return (
   <>
    <div className="contain-fluid my-5">
    <div className="row">
        <div className="col-lg-2 col-12">
           <LeftNav/>
        </div>
        <div className="col-lg-10 col-12">
           <h5 className='bg-secondary text-light text-center p-1'>Main Catagory </h5>
           <form className='p-3' onSubmit={postdata}>
            <div className="mb-3">
                <label htmlFor="name">Name</label>
                <input type="text" name="name" id ='name' placeholder='Enter Maicategeory Name:'  className='form-control' onChange={getdata}/>
            </div>
            <div className="mb-3">
                <button type='submit' className='btn btn-secondary w-100'>Add</button>
            </div>
           </form>
        </div>
    </div>
  </div>
   </>
  )
}
