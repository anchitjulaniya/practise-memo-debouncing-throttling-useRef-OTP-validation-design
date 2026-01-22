import React from 'react'

function isPrime(num) {
    // Numbers less than or equal to 1 are not prime.
    if (num <= 1) return false;
    // 2 is the only even prime number.
    if (num === 2) return true;
    // Exclude all other even numbers.
    if (num % 2 === 0) return false;

    // Check for odd divisors from 3 up to the square root of num.
    const limit = Math.sqrt(num);
    for (let i = 3; i <= limit; i += 2) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}
    const findNthPrime = (n) => {
    if (n < 1) {
        throw new Error("There is no zeroth or negative prime number; use positive integers starting from 1.");
    }

    let count = 0;
    let num = 1; // Start checking from 1, the loop increments it to 2 initially.

    while (count < n) {
        num++;
        if (isPrime(num)) {
            count++;
        }
    }
    return num;
}

function DemouseMemo() {
    const [text, setText] = React.useState(1);
    const prime = React.useMemo(()=>findNthPrime(text), [text]);
    const [isDark, setIsDark] = React.useState(false);
// const prime = findNthPrime(text);

  return (
    <div className={`${isDark ? "text-white bg-slate-800" : "text-black bg-slate-100"} h-screen w-full flex flex-col items-center justify-center`}>
        <h1>DemouseMemo</h1>
        <button className='border border-red-500 ' onClick={()=>{setIsDark(!isDark); console.log(isDark)}}>🌚 dark</button>
        <div>
            <input type='Number' className={`border ${isDark ? " border-white" : "border-black"}`} value={text} onChange={(e)=>setText(e.target.value)} />
            <p className='text-bold text-lg'>Prime number: {prime}</p>
        </div>
    </div>
  )
}

export default DemouseMemo