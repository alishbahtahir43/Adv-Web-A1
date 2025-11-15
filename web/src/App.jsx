import Intro from "./components/intro.jsx";
import About from "./components/About.jsx";
import Objectives from "./components/Objective.jsx";
import Skills from "./components/Skills.jsx"
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import Portfolio from "./components/Portfolio.jsx";


export default function App() {
return (
<div className="w-screen mx-auto p-6 space-y-12 ">
<Intro />
<About />
<Skills />
<Objectives />

<Education />
<Experience />
<Portfolio />
</div>
);
}