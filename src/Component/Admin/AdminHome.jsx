import React from 'react'
import LeftNav from './LeftNav'
import { Link } from 'react-router-dom'
export default function AdminHome() {
  return (
  <div className="contain-fluid my-5">
    <div className="row">
        <div className="col-lg-2 col-12">
           <LeftNav/>
        </div>
        <div className="col-lg-10 col-12">
           <div className="row">
            <div className="col-md-5">
                <img src="assets/images/bg_1.jpg"  height="420px" alt="" />
            </div>
            <div className="col-md-7 ">
              <h5 className='bg-secondary text-light text-center'>Admin Home</h5>
              <div className='d-flex'>
                <div className='border  p-3 w-50'>Name</div>
                <div className='border  p-3 w-50'>Satyakirti Pandey</div>
              </div>
              <div className='d-flex'>
                <div className='border  p-3 w-50'>User</div>
                <div className='border  p-3 w-50'>Admin</div>
              </div>
              <div className='d-flex'>
                <div className='border  p-3 w-50'>Email</div>
                <div className='border  p-3 w-50'>admin@eshopper.com</div>
              </div>
              <div className='d-flex'>
                <div className='border  p-3 w-50'>phone</div>
                <div className='border  p-3 w-50'>+91 9354880382</div>
              </div>
              <div className='d-flex'>
                <div className='border  p-3 w-50'>Role</div>
                <div className='border  p-3 w-50'>Admin</div>
              </div>
              <div className='mt-3'>
                <Link to="/admin-update" className='btn btn-secondary w-100'>update profile </Link>
              </div>
            </div>
           </div>
        </div>
    </div>
  </div>
  )
}
