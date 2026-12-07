
import { useEffect, useState } from "react";
import API from "./api";
import Auth from "./Auth";
import EmployerDashboard from "./EmployerDashboard";
import { Routes, Route } from "react-router-dom";
import ResetPassword from "./ResetPassword";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  ArrowRight,
  Bookmark,
  Clock3,
  Building2,
  Menu,
  X,
  Code2,
  Palette,
  ChartNoAxesCombined,
  Megaphone,
  Users,
} from "lucide-react";

import "./App.css";

const categories = [
  { name: "Technology", count: "120+", icon: Code2 },
  { name: "Design", count: "85+", icon: Palette },
  { name: "Marketing", count: "64+", icon: Megaphone },
  { name: "Business", count: "92+", icon: ChartNoAxesCombined },
];
function AppRoutes() {
  return (
    <Routes>
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route path="/*" element={<Home />} />
    </Routes>
  );
}
function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [savedJobs, setSavedJobs] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  // Authentication
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  // Job application
  const [selectedJob, setSelectedJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [applying, setApplying] = useState(false);
  const [applicationMessage, setApplicationMessage] = useState("");
  const [applicationSuccess, setApplicationSuccess] = useState(false);

  // Fetch jobs from MongoDB
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await API.get("/jobs");

        const formattedJobs = response.data.jobs.map((job) => ({
          id: job._id,
          title: job.title,
          company: job.company,
          location: job.location,
          type: job.jobType,
          category: job.category,
          salary: job.salary,
          logo: job.company?.charAt(0).toUpperCase() || "H",
          color: "#e9e7ff",
          logoColor: "#6254d9",
          posted: "Recently posted",
        }));

        setJobs(formattedJobs);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setError("Unable to load jobs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Successful login or registration
  const handleAuthSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setShowAuth(false);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setSelectedJob(null);
    setShowAuth(false);
    setMenuOpen(false);
    setApplicationMessage("");
  };

  // Open application form
  const openApplication = (job) => {
    setApplicationMessage("");
    setApplicationSuccess(false);
    setCoverLetter("");
    setSelectedJob(job);

    if (!user || !localStorage.getItem("token")) {
      setShowAuth(true);
    }
  };

  // Submit application to backend
  const handleApply = async (e) => {
    e.preventDefault();

    if (!user || !localStorage.getItem("token")) {
      setShowAuth(true);
      return;
    }

    if (user.role !== "jobseeker") {
      setApplicationMessage(
        "Only job seekers can apply for jobs."
      );
      return;
    }

    if (!selectedJob) {
      setApplicationMessage("Please select a job first.");
      return;
    }

    try {
      setApplying(true);
      setApplicationMessage("");

      await API.post(`/applications/${selectedJob.id}`, {
        coverLetter,
      });

      setApplicationSuccess(true);
      setApplicationMessage(
        "Your application has been submitted successfully!"
      );
      setCoverLetter("");
    } catch (err) {
      setApplicationSuccess(false);
      setApplicationMessage(
        err.response?.data?.message ||
        "Unable to submit your application. Please try again."
      );
    } finally {
      setApplying(false);
    }
  };

  // Search and filter jobs
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesLocation =
      (job.location || "")
        .toLowerCase()
        .includes(location.toLowerCase());

    const matchesFilter =
      activeFilter === "All" || job.type === activeFilter;

    return matchesSearch && matchesLocation && matchesFilter;
  });

  // Save and unsave jobs
  const toggleSave = (id) => {
    setSavedJobs((previous) =>
      previous.includes(id)
        ? previous.filter((jobId) => jobId !== id)
        : [...previous, id]
    );
  };

  // Show authentication screen
  if (showAuth) {
    return (
      <Auth
        onSuccess={handleAuthSuccess}
        onBack={() => setShowAuth(false)}
      />
    );
  }
    // Automatically show Employer Dashboard to employers
  if (user?.role === "employer") {
    return (
      <EmployerDashboard
        user={user}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">
            <BriefcaseBusiness size={23} />
          </span>
          Hire<span>Hub</span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "show" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#jobs" onClick={() => setMenuOpen(false)}>Find Jobs</a>
          <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </div>

        <div className="nav-actions">
          {user ? (
            <>
              <span style={{ fontWeight: "600", color: "#192238" }}>
                Hi, {user.name}
              </span>

              <button
                className="signup-btn"
                onClick={handleLogout}
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <button
                className="login-btn"
                onClick={() => setShowAuth(true)}
              >
                Log in
              </button>

              <button
                className="signup-btn"
                onClick={() => setShowAuth(true)}
              >
                Get Started <ArrowRight size={16} />
              </button>
            </>
          )}
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="live-dot"></span>
              Your next opportunity starts here
            </div>

            <h1>
              Find the work
              <br />
              that <span>moves you.</span>
            </h1>

            <p className="hero-description">
              Discover exciting career opportunities, connect with
              amazing companies, and take the next step in your career.
            </p>

            <div className="search-box">
              <div className="search-field">
                <Search size={20} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Job title or company"
                />
              </div>

              <div className="search-divider"></div>

              <div className="search-field">
                <MapPin size={20} />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City or remote"
                />
              </div>

              <button
                className="search-button"
                onClick={() =>
                  document.getElementById("jobs").scrollIntoView({
                    behavior: "smooth",
                  })
                }
              >
                Search Jobs
              </button>
            </div>

            <div className="popular-searches">
              <span>Popular:</span>
              <button onClick={() => setSearch("Developer")}>Developer</button>
              <button onClick={() => setSearch("Designer")}>Designer</button>
              <button onClick={() => setSearch("Intern")}>Internship</button>
            </div>
          </div>

          <div className="hero-decoration">
            <div className="decoration-card">
              <div className="decoration-icon">
                <BriefcaseBusiness size={28} />
              </div>
              <div>
                <strong>Find your dream job</strong>
                <span>Thousands of opportunities</span>
              </div>
              <ArrowRight size={20} />
            </div>

            <div className="floating-stat">
              <strong>{jobs.length}+</strong>
              <span>Active opportunities</span>
            </div>

            <div className="hero-circle"></div>
          </div>
        </section>

        {/* Statistics */}
        <section className="stats-section" id="about">
          <div className="stat-item">
            <BriefcaseBusiness />
            <div>
              <strong>{jobs.length}</strong>
              <span>Active Jobs</span>
            </div>
          </div>

          <div className="stat-item">
            <Building2 />
            <div>
              <strong>850+</strong>
              <span>Companies</span>
            </div>
          </div>

          <div className="stat-item">
            <Users />
            <div>
              <strong>12,000+</strong>
              <span>Job Seekers</span>
            </div>
          </div>

          <div className="stat-item">
            <ChartNoAxesCombined />
            <div>
              <strong>95%</strong>
              <span>Success Rate</span>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="categories-section" id="categories">
          <div className="section-heading">
            <div>
              <span className="eyebrow">EXPLORE OPPORTUNITIES</span>
              <h2>Browse by category</h2>
              <p>Find the perfect role in your field.</p>
            </div>

            <a href="#jobs" className="view-all">
              Explore all <ArrowRight size={17} />
            </a>
          </div>

          <div className="category-grid">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  className="category-card"
                  key={category.name}
                  onClick={() => {
                    setSearch("");
                    setLocation("");
                    setActiveFilter("All");

                    document.getElementById("jobs").scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                >
                  <span className="category-icon">
                    <Icon size={23} />
                  </span>

                  <strong>{category.name}</strong>
                  <span>{category.count} opportunities</span>

                  <ArrowRight className="category-arrow" size={18} />
                </button>
              );
            })}
          </div>
        </section>

        {/* Jobs */}
        <section className="jobs-section" id="jobs">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HANDPICKED FOR YOU</span>
              <h2>Featured opportunities</h2>
              <p>Explore the latest opportunities from HireHub.</p>
            </div>

            <a href="#jobs" className="view-all">
              View all jobs <ArrowRight size={17} />
            </a>
          </div>

          <div className="job-filters">
            {["All", "Full-time", "Part-time", "Internship", "Contract"].map(
              (filter) => (
                <button
                  key={filter}
                  className={
                    activeFilter === filter ? "filter active" : "filter"
                  }
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              )
            )}
          </div>

          <div className="jobs-grid">
            {loading ? (
              <div className="no-results">
                <p>Loading jobs...</p>
              </div>
            ) : error ? (
              <div className="no-results">
                <h3>Something went wrong</h3>
                <p>{error}</p>
              </div>
            ) : filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <article className="job-card" key={job.id}>
                  <div className="job-top">
                    <div
                      className="company-logo"
                      style={{
                        backgroundColor: job.color,
                        color: job.logoColor,
                      }}
                    >
                      {job.logo}
                    </div>

                    <button
                      className={`save-btn ${
                        savedJobs.includes(job.id) ? "saved" : ""
                      }`}
                      onClick={() => toggleSave(job.id)}
                      aria-label="Save job"
                    >
                      <Bookmark
                        size={19}
                        fill={
                          savedJobs.includes(job.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>
                  </div>

                  <span className="job-posted">
                    <Clock3 size={14} /> {job.posted}
                  </span>

                  <h3>{job.title}</h3>
                  <p className="company-name">{job.company}</p>

                  <div className="job-tags">
                    <span>{job.type}</span>
                    <span>{job.location}</span>
                  </div>

                  <div className="job-bottom">
                    <div>
                      <strong>{job.salary}</strong>
                      <span>/ month</span>
                    </div>

                    <button
                      className="apply-btn"
                      onClick={() => openApplication(job)}
                    >
                      Apply <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <div className="no-results">
                <Search size={30} />
                <h3>No jobs found</h3>
                <p>Try changing your search terms or filters.</p>

                <button
                  onClick={() => {
                    setSearch("");
                    setLocation("");
                    setActiveFilter("All");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Call to action */}
        <section className="cta-section">
          <div>
            <span>READY FOR YOUR NEXT CHAPTER?</span>
            <h2>Your dream career is one click away.</h2>
            <p>Explore opportunities and find where you belong.</p>
          </div>

          <a href="#jobs">
            Explore Jobs <ArrowRight size={18} />
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="brand">
          <span className="brand-icon">
            <BriefcaseBusiness size={21} />
          </span>
          Hire<span>Hub</span>
        </a>

        <p>Connecting great talent with great opportunities.</p>
        <span>© 2026 HireHub. Built with passion.</span>
      </footer>

      {/* Job application popup */}
      {selectedJob && (
        <div
          style={styles.overlay}
          onClick={(e) => {
            if (e.target === e.currentTarget && !applying) {
              setSelectedJob(null);
              setApplicationMessage("");
            }
          }}
        >
          <div style={styles.modal}>
            <button
              style={styles.closeButton}
              onClick={() => {
                if (!applying) {
                  setSelectedJob(null);
                  setApplicationMessage("");
                }
              }}
              aria-label="Close application form"
            >
              <X size={22} />
            </button>

            <h2 style={styles.modalTitle}>Apply for this job</h2>

            <div style={styles.jobInfo}>
              <h3>{selectedJob.title}</h3>
              <p>{selectedJob.company}</p>
              <p>{selectedJob.location}</p>
            </div>

            {user?.role !== "jobseeker" ? (
              <p style={styles.error}>
                Only job seekers can apply for jobs.
              </p>
            ) : applicationSuccess ? (
              <div>
                <p style={styles.success}>{applicationMessage}</p>

                <button
                  style={styles.submitButton}
                  onClick={() => {
                    setSelectedJob(null);
                    setApplicationMessage("");
                    setApplicationSuccess(false);
                  }}
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleApply}>
                <label style={styles.formLabel}>
                  Cover Letter
                </label>

                <textarea
                  style={styles.textarea}
                  placeholder="Tell the employer why you are suitable for this job..."
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  rows={6}
                  required
                />

                {applicationMessage && (
                  <p style={styles.error}>{applicationMessage}</p>
                )}

                <button
                  type="submit"
                  style={styles.submitButton}
                  disabled={applying}
                >
                  {applying ? "Submitting..." : "Submit Application"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(15, 20, 40, 0.65)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    zIndex: 9999,
  },
  modal: {
    position: "relative",
    background: "#ffffff",
    width: "100%",
    maxWidth: "520px",
    maxHeight: "90vh",
    overflowY: "auto",
    padding: "32px",
    borderRadius: "16px",
    boxShadow: "0 15px 50px rgba(0,0,0,0.2)",
    boxSizing: "border-box",
  },
  closeButton: {
    position: "absolute",
    top: "16px",
    right: "16px",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    color: "#555",
  },
  modalTitle: {
    fontSize: "25px",
    color: "#192238",
    marginBottom: "20px",
    paddingRight: "25px",
  },
  jobInfo: {
    background: "#f7f7ff",
    padding: "16px",
    borderRadius: "10px",
    marginBottom: "22px",
  },
  formLabel: {
    display: "block",
    fontWeight: "600",
    marginBottom: "10px",
    color: "#333",
  },
  textarea: {
    width: "100%",
    padding: "13px",
    border: "1px solid #ddd",
    borderRadius: "9px",
    fontSize: "15px",
    fontFamily: "inherit",
    resize: "vertical",
    boxSizing: "border-box",
  },
  submitButton: {
    width: "100%",
    padding: "14px",
    marginTop: "20px",
    background: "#6c5ce7",
    color: "#fff",
    border: "none",
    borderRadius: "9px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
  },
  error: {
    color: "#d93025",
    fontSize: "14px",
    marginTop: "14px",
  },
  success: {
    color: "#188038",
    fontSize: "15px",
    marginTop: "14px",
    marginBottom: "10px",
  },
};

export default AppRoutes;
