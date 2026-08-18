import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Profile from "../components/Profile";
import Footer from "../components/Footer";

function Home({ setIsLogin }) {
  return (
    <>
      <Navbar setIsLogin={setIsLogin} />

      <Hero />

      <Profile />

      <Footer />
    </>
  );
}

export default Home;