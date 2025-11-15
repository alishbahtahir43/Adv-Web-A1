import { FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";
import Pic from "../../public/pics/a-pic.jpg"
export default function Intro() {
return (
<section className="text-center py-10 bg-blue-400 rounded-2xl shadow ">
<img
src={Pic}
className="w-32 h-32 mx-auto rounded-full object-cover border"
/>

<h1 className="text-4xl font-bold mt-4">Alishbah Tahir</h1>
<p className="text-gray-600 mt-2">Front-End Developer | React Developer</p>


<div className="mt-4">
<p>Email: Alishbahtahir1@gmail.com</p>
<p>Phone: 0330-6220300</p>
</div>
 <div className="text-white flex text-center  justify-center gap-6 py-3">
      <a
        href="https://twitter.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaTwitter size={30} className="text-white" />
      </a>

      <a
        href="https://github.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaGithub size={30} className="text-white" />
      </a>

      <a
        href="https://linkedin.com/in/yourusername"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaLinkedin size={30} className="text-white" />
      </a>
    </div>
     <div className="text-center mt-6">
      <a
        href="/MyCV.pdf" // Place your CV in the public folder
        download
        className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300"
      >
        Download CV
      </a>
    </div>
</section>
);
}