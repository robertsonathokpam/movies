import React from "react";

const Hero = ({ text }) => {
  return <header className="p-4 bg-dark text-white">{text}</header>;
};

//tmdb api key:52b9388ffea14f890f1cab063c549570
//example link :https://api.themoviedb.org/3/movie/550?api_key=&language=en-US&query=star%20wars&page=1&include_adult=false
const SearchView = ({ keyword, searchResults }) => {
      const title = `you are searching  ${keyword}`;
      console.log(title);
      console.log(searchResults,"are the search results ");
      return (
        <div>
          {/*<Hero text="you are searching for...." />*/}
          <Hero text={title} />
        </div>
      );
};
export default SearchView;
