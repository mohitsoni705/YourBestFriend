import React from 'react';

const LeftNav = () => {
  return (
    <aside className="w-72 bg-gray-100 p-6 pt-28 border-r h-screen overflow-y-auto">
      <div className="mb-6">
        <h3 className="font-bold mb-2">🏫 Department</h3>
        <select className="w-full p-3 border rounded-xl">
          <option>All Departments</option>
          <option>MCA GENRAL -F</option>
        </select>
      </div>

      <div className="mb-6">
        <h3 className="font-bold mb-2">📅 Unit</h3>
        <select className="w-full p-3 border rounded-xl" > 
          <option>All Unit</option>
          {[...Array(5)].map((_, i) => (
            <option key={i + 1}>{`${i + 1} Unit`}</option>
          ))}
        </select>
      </div>

      <div>
        <h3 className=" font-bold mb-2">📖 Subject</h3>
        <select className="w-full p-3 border rounded-xl">
          <option>All Subjects</option>
          <option>Mathematics</option>
          <option>Python</option>
          <option>C Programming</option>
          <option>Data Structures and Algorithm</option>
          <option>Design and Thinking</option>
          <option>Communication</option>
        </select>
      </div>
    </aside>
  );
};

export default LeftNav;
