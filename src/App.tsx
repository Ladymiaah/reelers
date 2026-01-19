// src/App.tsx


import Navbar from "./component/Navbar";
import HeroSection from "./component/HeroSection"



const App: React.FC = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
    </div>
  );
};

export default App;