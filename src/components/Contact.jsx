import React from 'react';

export default function Contact() {
  return (
    <section
      id="contact"
      className="max-w-3xl mx-auto p-6 mt-16 bg-gray-800 rounded-lg hover:shadow-lg hover:shadow-blue-500 duration-300 text-gray-300 text-center"
    >
      <h2 className="text-3xl font-bold mb-6 text-blue-400">Get In Touch</h2>
      <p className="mb-4">Reach me out through my mail and for viewing my profile:</p>
      <p className="mb-2">
        Email:{' '}
        <a href="mailto:nspreethikagmail.com" className="text-blue-400 hover:underline">
          nspreethikagmail.com
        </a>
      </p>
      <div className="flex justify-center space-x-4 sm:space-x-6 mt-4 text-base sm:text-lg">
        <a
          href="https://linkedin.com/in/preethika-ns-649030363"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/SaiPreethika344"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}
