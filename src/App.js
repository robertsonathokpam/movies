import "./App.css";
import Navbar from "./components/Navbars";
import Home from "./components/Homes";
import AboutView from "./components/Aboutviews";
import SearchView from "./components/Searchview";
import { Routes, Route } from "react-router-dom";
import { useState, useEffect} from "react";

function App() {
  const [searchtext, setSearchtext] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  /*console.log(searchtext, "was the new default");
    setTimeout(() => {
    setSearchtext("New text");
    console.log("is the new default");
  }, 2000);*/

  useEffect(()=>{
    console.log( searchtext," is the search text");
    //fetch(`https://api.themoviedb.org/3/movie/${searchtext}?api_key=52b9388ffea14f890f1cab063c549570&language=en-US&page=1&include_adult=false`)
    fetch(`https://api.themoviedb.org/3/search/movie/${searchtext}?api_key=52b9388ffea14f890f1cab063c549570&language=en-US&&page=1&include_adult=false`)
    .then(response=>response.json())
    .then(data=> {
      setSearchResults(data.results)//results is typed since the json page display the imformation as results
        console.log(data);
    })     
  },[searchtext])
  
  return (
    <div>
      <Navbar  searchtext={searchtext}  setSearchtext={setSearchtext} />
      <Routes>
        <Route path="/about" element={<AboutView />} />
        {/*<Route path="/about"  Component={AboutView} />*/}
        <Route path="/home" element={<Home />} />
        <Route
          path="/search" element={<SearchView keyword={searchtext} searchResults={searchResults}/>} />                 
      </Routes>
    </div>
  );
}

export default App;
