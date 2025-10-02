const Home = () => {
  return (
    <div className="text-center">
      {/* Hero Banner */}
      <img
        src="/harwardschool.jpg"
        alt="School Campus"
        className="w-full h-64 object-cover rounded-lg shadow-md"
      />
      <h2 className="mt-6 text-3xl font-bold">Welcome to Harward school</h2>
      <p className="text-gray-600 mt-2">
        Inspiring students with knowledge, discipline, and creativity.
      </p>

      {/* Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        <div className="p-4 border rounded-lg shadow bg-white">
          <h3 className="font-bold">Experienced Teachers</h3>
          <p className="text-gray-600 mt-2">Our staff is highly qualified and dedicated.</p>
        </div>
        <div className="p-4 border rounded-lg shadow bg-white">
          <h3 className="font-bold">Modern Facilities</h3>
          <p className="text-gray-600 mt-2">Equipped classrooms, labs, and library.</p>
        </div>
        <div className="p-4 border rounded-lg shadow bg-white">
          <h3 className="font-bold">Extracurriculars</h3>
          <p className="text-gray-600 mt-2">Sports, arts, and cultural activities.</p>
        </div>
      </div>
    </div>
  );
};
export default Home;
