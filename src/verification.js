import React from "react";
import "./App.css";
import { Link } from "react-router-dom";

function Verification(){

    const handleInput = (e) => {
      
      e.target.value = e.target.value.replace(/[^0-9]/g, "");
    };

    return(
        <div className= "page">
            <div className= "header">
                <div className= "header-logo">✈️</div>
                <div className= "header-text">WELLA</div>
            </div>

            <div className= "container">
                <div className= "container-logo">✈️</div>
                <h2> Check your mail </h2>
                <p className= "subtitle"> Please enter the 6-digit code we've sent to [email@domain.com]</p>

                <form>
                    <div className="form-group">
                      <label>
                      Code <span className="required">*</span>
                      </label>
                      </div>

               <div className="code-inputs">
                {Array(6)
                .fill("")
                .map((_, index) => (
               <input
                key={index}
                type="text"
                maxLength="1"
                inputMode="numeric"
                pattern="[0-9]*"
                onInput={handleInput}
              />
            ))}
        </div>

               <button type="submit" className="btn">
                Verify
               </button>

               <button type="submit" className="btn2">
                Back
               </button>

                <p className="resend-text">
                Didn’t receive a code? <span>Resend in 30s</span>
                </p>

              </form>
            </div>
        </div>
    );

}

export default Verification;