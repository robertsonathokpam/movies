//import Hero from "./components/Heroes";
const Hero = ({ text }) => {
  return (
    <header className="p-4 bg-dark text-white">
      {text}
    </header>
  );
};
const Home = () => {
  return (
    <div>
      <Hero text="This is the home page.Welcome to react 201" />
      {/*<h1>hello </h1>*/}
    </div>
  );
};

export default Home;
