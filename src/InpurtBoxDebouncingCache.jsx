import React, { useEffect } from "react";
import Input from "./Input";

const deb = (fn, delay)=>{
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(()=>fn(...args),delay);
    }
}

function App() {
  const [search, setSearch] = React.useState("");
  const [result, setResult] = React.useState([]);
  const [showResults, setShowResults] = React.useState(false);
  const [caches,setCaches] = React.useState({});


  const fetchAPI = async () => {
    
    if(search == "") return;
    const qu = search;

    if(caches[qu]){
      setResult(caches[qu])
      console.log("cached");
      return;
    }

    const getResonse = await fetch(
      `https://dummyjson.com/recipes/search?q=${qu}`,
    );
    const data = await getResonse.json();

    console.log(data?.recipes);
    setResult(data?.recipes.slice(0, 10));
    setCaches(prev => ({...prev, [qu]:data?.recipes.slice(0, 10)}));
    
  };

  useEffect(() => {
    let timer = setTimeout(fetchAPI, 500);

    return ()=>clearTimeout(timer);
  }, [search]);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h1>Recepies</h1>
      <input
        onChange={(e) => deb(setSearch(e.target.value), 500)}
        style={{ width: "400px", borderRadius: "20px", padding: "10px" }}
        type="text"
        placeholder="text"
        onFocus={()=>setShowResults(true)}
        onBlur={()=>setShowResults(false)}
      />
      
      {(search.length > 0 && result.length>0 && showResults) && <div style={{ width: "400px", borderRadius: "20px", border: "1px solid black" }}>
        <ul style={{ listStyle: "none" }}>
          { result?.map((item) => <li style={{marginTop: "5px", cursor: "pointer", }}>🔍 {item?.name}</li>)}
        </ul>
      </div>}
      {/* <Input /> */}
    </div>
  );
}

export default App;
