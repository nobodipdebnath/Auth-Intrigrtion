// import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { use } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../contexts/AuthContext";
// import { auth } from "../../firebase.init";

export const Register = () => {
  const { createUser } = use(AuthContext);
  const navigate = useNavigate();

  const handelRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(name, email, password);

    // createUserWithEmailAndPassword(auth, email, password)
    // .then(result => {
    //     console.log(result.user);
    // })
    // .catch(error => {
    //     console.log(error);
    // })

    createUser(email, password)
      .then((result) => {
        console.log(result);
        navigate('/login');
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div>
      <div className="card mx-auto mt-10 bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <h1 className="text-4xl text-center font-bold">Register Now!</h1>
        <div className="card-body">
          <form onSubmit={handelRegister} className="fieldset">
            <label className="label">name</label>
            <input
              type="text"
              className="input"
              name="name"
              placeholder="name"
            />
            <label className="label">Email</label>
            <input
              type="email"
              className="input"
              name="email"
              required
              placeholder="Email"
            />
            <label className="label">Password</label>
            <input
              type="password"
              className="input"
              name="password"
              placeholder="Password"
            />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button type="submit" className="btn btn-neutral mt-4">
              Register
            </button>
          </form>
          <p>
            Already an Account? please{" "}
            <Link to="/login" className="text-blue-600 underline">
              {" "}
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
