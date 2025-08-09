import React from "react";

const courses = [
  {
    image: "",
    title: "Bachelor of Science in Information Technology",
    description:
      "BsIT is a comprehensive program blends hard-core technical skills with real-world application.",
    link: "#",
  },
  {
    image: "",
    title: "Bachelor of Science in Computer Science",
    description:
      "BsCS is a deep dive into computational theory, cutting-edge development.",
    link: "#",
  },
  // Add more courses here as needed
];

const CoursesSection = () => {
  return (
    <section className="courses-section">
      <h2>Explore Our Programs</h2>
      <p>
        Dream bigger. Achieve more. At Elden College of Goon Lord, we don’t just
        offer degrees—we launch careers, ignite passions, and shape tomorrow’s
        leaders.
      </p>
      <div className="courses-cards">
        {courses.map((course, idx) => (
          <div className="course-card-outline" key={idx}>
            <div className="course-img-placeholder">
              <img src="" alt="" />
            </div>
            <div className="course-card-content">
              <strong>{course.title}</strong> {course.description}
            </div>
          </div>
        ))}
      </div>
      <div className="view-all-courses">
        <a href="#">View All Courses</a>
      </div>
    </section>
  );
};

export default CoursesSection;
