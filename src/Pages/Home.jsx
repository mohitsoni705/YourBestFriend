import React from 'react';

const Home = () => {
  return (
    <div className="pt-28 px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-700 mb-2">Welcome to EduNotes</h2>
        <p className="text-lg text-gray-500">Your one-stop destination for college study materials</p>
      </div>

      {/* Notes grid (placeholder) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-lg border">
            <h4 className="text-lg font-semibold text-gray-700 mb-2">Sample Note {i + 1}</h4>
            <p className="text-sm text-gray-500 mb-4">This is a brief description of the note content...</p>
            <div className="flex justify-between text-sm text-gray-400">
              <span>Department</span>
              <span>Subject</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
