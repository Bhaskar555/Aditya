import { useState } from "react";
import About from "./components/about/About";
import Campus from "./components/Campus/Campus";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/navbar/Navbar";
import Program from "./components/Programs/Program";
import Testimonials from "./components/testimonials/Testimonials";
import Title from "./components/Title/Title";
import VideoPlayer from "./components/VideoPlayer/VideoPlayer";


function App() {
  const [videoPlay,setVideoPlay]=useState(false)

  return(
    <>
    <Navbar/>
    <Hero/>
    <div className="container">
        <Title subTitle='our program' title='What We Offer'/>
        <Program/>
        <About setVideoPlay={setVideoPlay}/>
        <Title subTitle='Gallery' title='Campus Photos'/>
        <Campus/>
        <Title subTitle='testimonials' title='What Students Say'/>
        <Testimonials/>
        <Title subTitle='contact us' title='Get in Touch'/>
        <Contact/>
        <Footer/>
    </div>
    <VideoPlayer videoPlay={videoPlay} setVideoPlay={setVideoPlay}/>
    </>
  );
}

export default App
