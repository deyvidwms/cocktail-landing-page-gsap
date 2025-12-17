import React from "react";

import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, SplitText);

const App: React.FC = () => {
  return (
    <div className="flex-center h-screen">
      <h1 className="text-4xl font-bold text-red-500">Hello, GSAP!</h1>
    </div>
  );
};

export default App;
