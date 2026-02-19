import React from "react";
import "./App.css";
import { Link } from "react-router-dom";

function Login() {
    return(
        <div className= "page">
          <div className= "header">
            <div className= "header-logo">✈️</div>
            <span className= "header-text">WELLA</span>
          </div>

          <div className= "container">
            <div className= "container-logo">✈️</div>

            <h2> Welcome Back To WELLA</h2>
            <p className="subtitle"> Sign in to Explore the world </p>
            
            <form>
                <div className="form-group">
                     <label>
                      Email <span className="required">*</span>
                      </label>
                    <input type= "email" placeholder= "Email"/>
                </div>

                <div className="form-group">
                     <label>
                      Password <span className="required">*</span>
                      </label>
                    <input type= "password" placeholder= "Password"/>
                </div>

                <div className= "forgot">
                 <Link to="/">Forgot Password?</Link>
                </div>

                <button type="submit" className="btn"> 
                  Sign In
                </button>

                <p className="signup">
                 Don't have an account?  <Link to="/signup">Sign up</Link>
                </p>
              </form>
            </div>
        </div>
    );
}

export default Login;
