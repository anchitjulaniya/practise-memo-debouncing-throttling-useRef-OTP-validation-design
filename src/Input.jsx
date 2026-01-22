import React, { useRef, useEffect } from 'react';



function Input() {
  const inputRef = useRef(null);

  useEffect(() => {
    // Focus the input element when the component mounts
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []); // Empty dependency array runs the effect once

  return <input placeholder='Email' ref={inputRef} type="text" />;
}

export default Input;