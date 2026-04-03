import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Video Editor & Content Creator</h4>
                <h5>Self-Employed</h5>
              </div>
              <h3>2024 - Present</h3>
            </div>
            <p>
              Managed the end-to-end production process, including conceptualization, footage selection, and post-production. Collaborated with various creators/brands to deliver tailored video assets.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Content Strategist</h4>
                <h5>ali.onedit</h5>
              </div>
              <h3>2024 - Present</h3>
            </div>
            <p>
              Developed a unique visual style for a growing Instagram community, focusing on high-quality edits and storytelling. Consistently utilized trending formats to maximize reach and audience retention.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Professional Video Editing Suite</h4>
                <h5>Certification</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Certified in professional video editing, mastering tools and techniques for narrative cutting, motion graphics, and color correction.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
