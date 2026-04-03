import { useState, useCallback, useEffect } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const Work = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    fetch("https://api.github.com/users/azhar235/repos")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const formatted = data.map((repo: any) => ({
            title: repo.name.replace(/[-_]/g, " "),
            category: repo.homepage ? "Deployed Project" : "Open Source",
            tools: repo.language || "Multiple Languages",
            image: "",
            link: repo.html_url,
          }));
          setProjects(formatted);
        } else {
          // Fallback static array if Github has no repositories to return
          setProjects([
            {
              title: "Cinematic Travel Montage",
              category: "Video Editing",
              tools: "Premiere Pro, After Effects",
              image: "",
            },
            {
              title: "Commercial Ad Campaign",
              category: "Motion Graphics",
              tools: "After Effects, DaVinci Resolve",
              image: "",
            },
            {
              title: "Short Film Color Grading",
              category: "Color Correction",
              tools: "DaVinci Resolve",
              image: "",
            },
          ]);
        }
      })
      .catch((error) => {
        console.error("Error fetching repos:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating || projects.length === 0) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating, projects.length]
  );

  const goToPrev = useCallback(() => {
    if (projects.length === 0) return;
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide, projects.length]);

  const goToNext = useCallback(() => {
    if (projects.length === 0) return;
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide, projects.length]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        {loading ? (
          <p style={{ color: "white", marginTop: "2rem" }}>Loading projects...</p>
        ) : projects.length === 0 ? (
          <p style={{ color: "white", marginTop: "2rem" }}>No projects found.</p>
        ) : (
          <div className="carousel-wrapper">
            {/* Navigation Arrows */}
            <button
              className="carousel-arrow carousel-arrow-left"
              onClick={goToPrev}
              aria-label="Previous project"
              data-cursor="disable"
            >
              <MdArrowBack />
            </button>
            <button
              className="carousel-arrow carousel-arrow-right"
              onClick={goToNext}
              aria-label="Next project"
              data-cursor="disable"
            >
              <MdArrowForward />
            </button>

            {/* Slides */}
            <div className="carousel-track-container">
              <div
                className="carousel-track"
                style={{
                  transform: `translateX(-${currentIndex * 100}%)`,
                }}
              >
                {projects.map((project, index) => (
                  <div className="carousel-slide" key={index}>
                    <div className="carousel-content">
                      <div className="carousel-info">
                        <div className="carousel-number">
                          <h3>0{index + 1}</h3>
                        </div>
                        <div className="carousel-details">
                          <h4>{project.title}</h4>
                          <p className="carousel-category">{project.category}</p>
                          <div className="carousel-tools">
                            <span className="tools-label">Tools & Features</span>
                            <p>{project.tools}</p>
                          </div>
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noreferrer"
                              style={{ color: "#fff", textDecoration: "underline", marginTop: "10px", display: "inline-block" }}
                              data-cursor="disable"
                            >
                              View Repository
                            </a>
                          )}
                        </div>
                      </div>
                      <div className="carousel-image-wrapper">
                        <WorkImage image={project.image} alt={project.title} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dot Indicators */}
            <div className="carousel-dots">
              {projects.map((_, index) => (
                <button
                  key={index}
                  className={`carousel-dot ${
                    index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to project ${index + 1}`}
                  data-cursor="disable"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Work;
