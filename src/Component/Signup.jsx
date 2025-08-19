import React, { useState } from "react";
import { Link } from "react-router-dom";
export default function Signup() {
  var [data, setdata] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    cpassword: "",
  });
  function getdata(e) {
    var name = e.target.name;
    var value = e.target.value;
    setdata((old) => {
      return {
        ...old,
        [name]: value,
      };
    });
  }
  function postdata(e) {
    e.preventDefault();
    if (data.cpassword === data.password) {
      alert(`
        name       :  ${data.name}
        username   :  ${data.name}
        email      :  ${data.email}
        phone      :  ${data.phone}
        password   :  ${data.password}
        cpassword  :  ${data.cpassword}
        `);
    } else {
      alert("password did not match");
    }
  }
  return (
    <>
      <div
        className="hero-wrap hero-bread"
        style={{ backgroundImage: "url('assets/images/bg_6.jpg')" }}
      >
        <div className="container-fluid w-50  m-auto">
          <h5 className="bg-secondary p-1 text-center text-light ">
            Signup Page
          </h5>
          <div>
            <form className="mb-2" onSubmit={postdata}>
              <div className="row">
                <div className="col-md-6 col-12">
                  <label htmlFor="name" className="text-dark">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    placeholder="Enter fullname:"
                    className="form-control"
                    onChange={getdata}
                  />
                </div>
                <div className="col-md-6 col-12">
                  <label htmlFor="name" className="text-dark">
                    User Name
                  </label>
                  <input
                    type="text"
                    name="username"
                    id="username"
                    placeholder="Enter username:"
                    className="form-control"
                    onChange={getdata}
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 col-12">
                  <label htmlFor="name" className="text-dark">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Enter Email Adress:"
                    className="form-control"
                    onChange={getdata}
                  />
                </div>
                <div className="col-md-6 col-12">
                  <label htmlFor="name" className="text-dark">
                    Phone No.
                  </label>
                  <input
                    type="number"
                    name="phone"
                    id="phone"
                    placeholder="Enter username:"
                    className="form-control"
                    onChange={getdata}
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 col-12">
                  <label htmlFor="name" className="text-dark">
                    {" "}
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    id="password"
                    placeholder="Enter Password:"
                    className="form-control"
                    onChange={getdata}
                  />
                </div>
                <div className="col-md-6 col-12">
                <label htmlFor="name" className="text-dark">
                    {" "}
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="cpassword"
                    id="cpassword"
                    placeholder="Enter Password:"
                    className="form-control"
                    onChange={getdata}
                  />   
                </div>
              </div>

              <div className="m-3">
                <button
                  className=" btn btn-secondary w-100 btn-lg"
                  type="submit"
                >
                  sign up
                </button>
              </div>
            </form>
          </div>
          <div className="text-dark d-flex justify-content-center">
            
            <Link className="text-dark" to="/login">
              Already user?Login here
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
