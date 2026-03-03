import React from 'react'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-200">

      {/* Navbar */}
      <div className="bg-neutral-700 text-white p-4 shadow-md">
        <h1 className="text-xl font-bold text-center">
          KL University - Student Attendance
        </h1>

        <div className="mt-2 text-center">
          <p><span className="font-semibold">Name:</span> M.SATYANARAYANA</p>
          <p><span className="font-semibold">Reg No:</span> 2500030164</p>
          <p><span className="font-semibold">Department:</span> CSE</p>
        </div>
      </div>

      {/* Attendance Cards */}
      <div className="flex flex-wrap justify-center gap-6 p-6">

        {/* Card 1 */}
        <div className="bg-green-500 p-6 rounded-lg shadow-lg w-64 text-center">
          <h2 className="font-bold text-lg">Mathematics</h2>
          <p className="text-2xl font-bold text-black-800 mt-2">82%</p>
        </div>

        {/* Card 2 */}
        <div className="bg-red-500 p-6 rounded-lg shadow-lg w-64 text-center">
          <h2 className="font-bold text-lg">Data Structures</h2>
          <p className="text-2xl font-bold text-black-800 mt-2">70%</p>
        </div>

        {/* Card 3 */}
        <div className="bg-pink-500 p-6 rounded-lg shadow-lg w-64 text-center">
          <h2 className="font-bold text-lg">Operating Systems</h2>
          <p className="text-2xl font-bold text-black-800 mt-2">55%</p>
        </div>

        {/* Card 4 */}
        <div className="bg-teal-500 p-6 rounded-lg shadow-lg w-64 text-center">
          <h2 className="font-bold text-lg">Computer Networks</h2>
          <p className="text-2xl font-bold text-black-800 mt-2">90%</p>
        </div>

        {/* Card 5 */}
        <div className="bg-fuchsia-500 p-6 rounded-lg shadow-lg w-64 text-center">
          <h2 className="font-bold text-lg">Database Systems</h2>
          <p className="text-2xl font-bold text-black-800 mt-2">65%</p>
        </div>

      </div>
    </div>
  )
}