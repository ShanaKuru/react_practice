import React from "react";
import "./App.css";
import {Link} from "react-router-dom";

function Signup() {
    return(
        <div className="page">
            <div className="header">
                <div className="header-logo">✈️</div>
                <div className="header-text">WELLA</div>
            </div>

            <div className="container">
                <div className="container-logo">✈️</div>

                <h3>Welcome to WELLA</h3>
                <p className="subtitle">Sign in to Explore the world</p>

                <form>
                    <div className="form-group">
                      <label>
                      Email <span className="required">*</span>
                      </label>
                      <input type="email" placeholder="Email"/>
                      </div>
                     
                      <div className="form-group">
                      <label>
                      Full Name <span className="required">*</span>
                      </label>
                      <input type="text" placeholder="Full Name"/>
                      </div>

                      <div className="form-group">
                      <label>
                      Password <span className="required">*</span>
                      </label>
                      <input type="password" placeholder="Password"/>
                      </div>

                      <div className="form-group">
                      <label>
                      Confirm Password <span className="required">*</span>
                      </label>
                      <input type="password" placeholder="Confirm Password"/>
                      </div>

                       <button type="submit" className="btn">
                       Sign Up
                       </button>

                       <p className="signup">
                       Already have an account? <Link to="/">Sign in</Link>
                       </p>

                </form>
            </div>
        </div>
    );
}

export default Signup;