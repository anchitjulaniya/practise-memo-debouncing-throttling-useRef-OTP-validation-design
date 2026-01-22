import React, { useState, useEffect, useRef } from "react";
import "./OTP.css";

const OTP_COUNT = 5;

function OTP() {
  const [otp, setOTP] = React.useState(new Array(OTP_COUNT).fill(""));
  const ref = useRef([]);

  const handleChange = (value, index) => {
    if (isNaN(value)) return;
    // console.log(value);

    const newValue = value.trim();
    const newOTP = [...otp];
    newOTP[index] = newValue.slice(-1);
    // console.log(newOTP);

    setOTP(newOTP);

    newValue && ref.current[index+1]?.focus();
  };

  const handleKeyDown = (e,index)=>{
      
      if(!e.target.value && e.key == "Backspace"){
         ref.current[index-1]?.focus();
    }

  }

  useEffect(() => {
    // ref.current = otp
    ref.current[0]?.focus();
  }, []);

  return (
    <div>
      <h1 style={{ margin: "auto", textAlign: "center" }}>OTP VERIFICATION</h1>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {otp.map((item, index) => (
          <input
            ref={(otp) => (ref.current[index] = otp)}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e)=>handleKeyDown(e, index)}
            value={otp[index]}
            key={"A" + index + 1}
            style={{
              width: "40px",
              height: "40px",
              border: "1px solid grey",
              paddingLeft: "10px",
              fontSize: "20px",
            }}
            type="text"
          />
        ))}
      </div>
    </div>
  );
}

export default OTP;
