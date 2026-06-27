import { FaUsers, FaCode, FaTrophy } from "react-icons/fa";

function Stats() {
  return (
    <section className="stats">

      <div className="stat-card">
        <FaCode className="icon" />
        <h2>500+</h2>
        <p>Interview Questions</p>
      </div>

      <div className="stat-card">
        <FaUsers className="icon" />
        <h2>1000+</h2>
        <p>Students Practiced</p>
      </div>

      <div className="stat-card">
        <FaTrophy className="icon" />
        <h2>95%</h2>
        <p>Success Rate</p>
      </div>

    </section>
  );
}

export default Stats;