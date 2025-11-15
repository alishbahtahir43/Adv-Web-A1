import React from "react";

const ProfessionalSkills = () => {
  return (
    <div className=" mx-auto mt-10 p-4 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Professional Skills</h2>

      {/* JavaScript */}
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="font-medium text-gray-700">JavaScript</span>
          <span className="font-medium text-gray-700">90%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div className="bg-blue-500 h-4 rounded-full" style={{ width: "90%" }}></div>
        </div>
      </div>

      {/* React */}
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="font-medium text-gray-700">React</span>
          <span className="font-medium text-gray-700">85%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div className="bg-green-500 h-4 rounded-full" style={{ width: "85%" }}></div>
        </div>
      </div>

      {/* CSS */}
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="font-medium text-gray-700">CSS</span>
          <span className="font-medium text-gray-700">80%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div className="bg-purple-500 h-4 rounded-full" style={{ width: "80%" }}></div>
        </div>
      </div>

      {/* Node.js */}
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="font-medium text-gray-700">Node.js</span>
          <span className="font-medium text-gray-700">70%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div className="bg-yellow-500 h-4 rounded-full" style={{ width: "70%" }}></div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalSkills;
