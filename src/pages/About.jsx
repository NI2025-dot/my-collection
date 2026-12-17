function About() {
  return (
    <section className="about-card">
      <p className="eyebrow">A little about me</p>
      <h1>About My Collection</h1>
      <div className="about-details">
        <div><span>Name</span><strong>Nadia Islam</strong></div>
        <div><span>Student ID</span><strong>C253224</strong></div>
        <div><span>Topic</span><strong>My Favourite Foods</strong></div>
        <div><span>Course</span><strong>CSE-2340 — Software Development 1</strong></div>
      </div>
      <p className="about-reason">
        I chose favourite foods because I enjoy exploring different dishes,
        their flavours and their origins, and I wanted to create a collection
        of foods that I like.
      </p>
    </section>
  );
}

export default About;