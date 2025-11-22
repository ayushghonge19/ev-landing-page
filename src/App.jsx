import Background from "./Components/Background/Background.jsx";
import Hero from "./Components/Hero/Hero.jsx";
import Navbar from "./Components/Navbar/Navbar.jsx";
import { useState ,useEffect } from "react";

const App = () => {
  let heroData = [
    {text1: "Dive into",text2 :"What you love!"},
    {text1: "Indulge",text2 :"Your Passions"},
    {text1: "Give in to",text2 :"Your Passions"}
  ]
  const [heroCounter, setHeroCounter] = useState(2);
  const [playStatus, setPlayStatus] = useState(false);
  useEffect(() => {
    if (playStatus) {
      setHeroCounter(0);
    }
    setInterval(() => { 
      if (!playStatus) {
        setHeroCounter((prevCounter) => (prevCounter + 1) % heroData.length);
      }
    }, 5000);
  }, [playStatus]);
  return (
    <div>
      <Background playStatus={playStatus} heroCounter={heroCounter}/>
      <Navbar />

      <Hero setPlayStatus={setPlayStatus}
            heroCounter={heroCounter}
            heroData={heroData[heroCounter]}
            setHeroCounter={setHeroCounter}
            playStatus={playStatus}
      />

    </div>
  )
}
export default App;