import React from 'react';

const projects = [
  {
    id: 1,
    title: 'AI-Powered Career Recommendation',
    description:
      'Developed and deployed a web app recommending career paths using AI algorithms. It analyzes user skills and interests to provide personalized suggestions. The app is designed to assist students and professionals in making informed career decisions.',
    link: 'https://preethika344.github.io/career_finder/',
  },
  {
    id: 2,
    title: 'Securing Digital Transactions Cryptography',
    description:
      'Implemented RSA and AES encryption algorithms to secure digital transactions, ensuring data confidentiality and integrity. Designed robust mechanisms to prevent data interception and tampering during transmission. Enhanced overall system security and user trust.',
  },
  {
    id: 3,
    title: 'Online Quiz Platform (Object-Oriented Analysis Design)',
    description:
      'Developed a scalable online quiz platform using UML for system architecture design. Features include multiple-choice questions, user registration, and real-time scoring. The platform supports a smooth user experience with secure data handling and performance optimization.',
  },
  {
    id: 4,
    title: 'AI-Powered Cloud-Based Resume Scanning System',
    description:
      'Created an AI-driven resume scanning system utilizing NLP to extract relevant candidate details and match with job requirements. Deployed on cloud platforms for reliability, scalability, and easy access. This system automates talent screening processes, saving recruitment time.',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto p-6 mt-12">
      <h2 className="text-3xl font-bold mb-8 text-blue-400">Projects</h2>
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map(({ id, title, description, link }) => (
          <div
            key={id}
            className="bg-gray-800 p-5 rounded-lg shadow-lg hover:shadow-blue-600 duration-300"
          >
            <h3 className="font-semibold text-lg mb-2 text-blue-300">{title}</h3>
            <p className="mb-3 text-gray-300">{description}</p>
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 underline"
              >
                View Project
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
