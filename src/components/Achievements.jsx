import React from "react";

export default function Achievements() {
  return (
    <div className="bg-gray-800 w-full sm:w-3/4 md:w-1/2 p-8 rounded-lg hover:shadow-lg hover:shadow-blue-600 duration-300 mx-auto">
      <h3 className="text-2xl font-bold mb-4 text-blue-400">Participation and Achievements</h3>
      <ul className="list-disc list-inside text-gray-300 text-sm md:text-base">
        <li>Best Poster Presentation Award at Saveetha University</li>
        <li>Presented research at IFeARP International Conference (Dec 2024)</li>
        <li>Participated in IDEA FORGE by Amritha Vishwa Vidyalayam (Jan 2025)</li>
        <li>Oracle Certified: Database Management & Java Programming</li>
        <li>Udemy Certified: Full-Stack Web Dev, Mastering Java Programming</li>
      </ul>
    </div>
  );
}
