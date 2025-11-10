import React from "react";

export default function Skills() {
  return (
    <div className="bg-gray-800 w-full sm:w-3/4 md:w-1/2 p-8 rounded-lg hover:shadow-lg hover:shadow-blue-600 duration-300 mx-auto">
      <h3 className="text-2xl font-bold mb-4 text-blue-400">Technical Skills</h3>
      <ul className="list-disc list-inside text-gray-300 text-sm md:text-base">
        <li>Programming Languages: Python (basic)</li>
        <li>Web Development: HTML, CSS, JavaScript</li>
        <li>Database: SQL, Oracle Database</li>
        <li>Tools: Git/GitHub, Canva, Microsoft Office Suite</li>
      </ul>
    </div>
  );
}
