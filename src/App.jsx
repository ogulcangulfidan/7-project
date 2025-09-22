import { useState } from "react";
import Header from "./Header";
import { courses } from "./Courses";
import Course from "./Course";
function App() {
  return (
    <>
      <Header />
      <div className="container">
        {courses.map((course) => (
          <Course key={course.id} course={course} />
        ))}
      </div>
    </>
  );
}

export default App;
