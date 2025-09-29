//import Hero from "./components/Heroes";

const Hero = ({text}) => {
  return <header className="p-4 bg-dark text-white">{text}</header>;
};

const AboutView = () => {
  return (
    <div>
      <Hero text="about us" />
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2 my-5">
            <p className="lead">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Praesentium suscipit blanditiis nam rerum error, laboriosam
              excepturi at aliquid harum eum minima voluptatibus fugit, sapiente
              optio accusamus quia rem nulla quasi.
            </p>
          </div>
        </div>
      </div>
      {/*<h1>about us</h1>*/}
    </div>
  );
};
export default AboutView;
