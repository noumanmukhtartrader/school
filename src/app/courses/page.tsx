const Courses = () => {
  const courseList = [
    { id: 1, name: "Mathematics", desc: "Advanced math courses from Grade 6–12." },
    { id: 2, name: "Science", desc: "Physics, Chemistry, and Biology with labs." },
    { id: 3, name: "Computer Science", desc: "Coding, AI, and IT fundamentals." },
    { id: 4, name: "English Literature", desc: "Improve communication and writing skills." },
    { id: 5, name: "Sports Training", desc: "Football, Cricket, Basketball, and Athletics." },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-6">Our Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courseList.map((course) => (
          <div key={course.id} className="border p-4 rounded-lg shadow bg-white">
            <h3 className="text-xl font-bold">{course.name}</h3>
            <p className="text-gray-600 mt-2">{course.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Courses;
