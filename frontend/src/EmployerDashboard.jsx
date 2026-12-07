
import { useEffect, useState } from "react";
import API from "./api";

function EmployerDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("post");
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    title: "",
    company: "",
    description: "",
    location: "",
    salary: "",
    jobType: "Full-time",
    category: "",
  });

  const loadJobs = async () => {
    try {
      const response = await API.get("/jobs/my-jobs");
      setJobs(response.data.jobs || []);
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not load your jobs.");
    }
  };

  const loadApplications = async () => {
    try {
      const response = await API.get("/applications/employer");
      setApplications(response.data.applications || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Could not load applications."
      );
    }
  };

  const loadDashboard = async () => {
    setLoading(true);
    await Promise.all([loadJobs(), loadApplications()]);
    setLoading(false);
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      await API.post("/jobs", form);

      setMessage("Job posted successfully!");
      setForm({
        title: "",
        company: "",
        description: "",
        location: "",
        salary: "",
        jobType: "Full-time",
        category: "",
      });

      await loadJobs();
      setActiveTab("jobs");
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not post the job.");
    } finally {
      setSaving(false);
    }
  };

  const updateApplicationStatus = async (applicationId, status) => {
    try {
      await API.put(`/applications/${applicationId}/status`, { status });

      setApplications((previous) =>
        previous.map((application) =>
          application._id === applicationId
            ? { ...application, status }
            : application
        )
      );

      setMessage(`Application ${status.toLowerCase()} successfully.`);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Could not update application."
      );
    }
  };

  const pageStyle = {
    minHeight: "100vh",
    background: "#f5f7fb",
    padding: "30px 5%",
    color: "#172033",
    fontFamily: "Arial, sans-serif",
  };

  const buttonStyle = (active) => ({
    padding: "12px 18px",
    border: "none",
    borderRadius: "8px",
    background: active ? "#2563eb" : "#e5e7eb",
    color: active ? "#fff" : "#333",
    cursor: "pointer",
    fontWeight: "600",
  });

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "7px",
    marginBottom: "16px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    boxSizing: "border-box",
    fontSize: "15px",
  };

  return (
    <div style={pageStyle}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "30px",
        }}
      >
        <div>
          <h1 style={{ margin: 0, color: "#1d4ed8" }}>HireHub Employer</h1>
          <p style={{ color: "#64748b" }}>
            Welcome, {user?.name || "Employer"}
          </p>
        </div>

        <button
          onClick={onLogout}
          style={{
            ...buttonStyle(false),
            background: "#fee2e2",
            color: "#b91c1c",
          }}
        >
          Log Out
        </button>
      </header>

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "25px",
        }}
      >
        <button
          style={buttonStyle(activeTab === "post")}
          onClick={() => {
            setMessage("");
            setActiveTab("post");
          }}
        >
          + Post a Job
        </button>

        <button
          style={buttonStyle(activeTab === "jobs")}
          onClick={() => {
            setMessage("");
            setActiveTab("jobs");
            loadJobs();
          }}
        >
          My Posted Jobs ({jobs.length})
        </button>

        <button
          style={buttonStyle(activeTab === "applications")}
          onClick={() => {
            setMessage("");
            setActiveTab("applications");
            loadApplications();
          }}
        >
          Manage Applications ({applications.length})
        </button>
      </div>

      {message && (
        <p
          style={{
            padding: "12px",
            background: "#dbeafe",
            color: "#1e40af",
            borderRadius: "8px",
          }}
        >
          {message}
        </p>
      )}

      {loading ? (
        <p>Loading dashboard...</p>
      ) : (
        <>
          {activeTab === "post" && (
            <section
              style={{
                background: "#fff",
                padding: "25px",
                borderRadius: "12px",
                maxWidth: "750px",
              }}
            >
              <h2>Post a New Job</h2>

              <form onSubmit={handlePostJob}>
                <label>Job Title</label>
                <input
                  style={inputStyle}
                  name="title"
                  value={form.title}
                  onChange={handleFormChange}
                  placeholder="e.g. Frontend Developer"
                  required
                />

                <label>Company Name</label>
                <input
                  style={inputStyle}
                  name="company"
                  value={form.company}
                  onChange={handleFormChange}
                  placeholder="Company name"
                  required
                />

                <label>Job Description</label>
                <textarea
                  style={{ ...inputStyle, minHeight: "120px" }}
                  name="description"
                  value={form.description}
                  onChange={handleFormChange}
                  placeholder="Describe the job..."
                  required
                />

                <label>Location</label>
                <input
                  style={inputStyle}
                  name="location"
                  value={form.location}
                  onChange={handleFormChange}
                  placeholder="e.g. Islamabad"
                  required
                />

                <label>Salary</label>
                <input
                  style={inputStyle}
                  name="salary"
                  value={form.salary}
                  onChange={handleFormChange}
                  placeholder="e.g. Rs. 80,000 - 120,000"
                />

                <label>Job Type</label>
                <select
                  style={inputStyle}
                  name="jobType"
                  value={form.jobType}
                  onChange={handleFormChange}
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Internship</option>
                  <option>Contract</option>
                </select>

                <label>Category</label>
                <input
                  style={inputStyle}
                  name="category"
                  value={form.category}
                  onChange={handleFormChange}
                  placeholder="e.g. Technology"
                  required
                />

                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    ...buttonStyle(true),
                    width: "100%",
                    opacity: saving ? 0.6 : 1,
                  }}
                >
                  {saving ? "Posting..." : "Publish Job"}
                </button>
              </form>
            </section>
          )}

          {activeTab === "jobs" && (
            <section>
              <h2>My Posted Jobs</h2>

              {jobs.length === 0 ? (
                <p>You have not posted any jobs yet.</p>
              ) : (
                jobs.map((job) => (
                  <div
                    key={job._id}
                    style={{
                      background: "#fff",
                      padding: "20px",
                      borderRadius: "10px",
                      marginBottom: "15px",
                    }}
                  >
                    <h3>{job.title}</h3>
                    <p>{job.company} · {job.location}</p>
                    <p>{job.jobType} · {job.category}</p>
                    <p>{job.salary || "Salary not specified"}</p>
                    <p>{job.description}</p>
                    <small>
                      Posted: {new Date(job.createdAt).toLocaleDateString()}
                    </small>
                  </div>
                ))
              )}
            </section>
          )}

          {activeTab === "applications" && (
            <section>
              <h2>Manage Applications</h2>

              {applications.length === 0 ? (
                <p>No applications received yet.</p>
              ) : (
                applications.map((application) => (
                  <div
                    key={application._id}
                    style={{
                      background: "#fff",
                      padding: "20px",
                      borderRadius: "10px",
                      marginBottom: "15px",
                    }}
                  >
                    <h3>{application.applicant?.name || "Applicant"}</h3>
                    <p>
                      Email: {application.applicant?.email || "Not available"}
                    </p>
                    <p>
                      Applied for: {application.job?.title || "Job"}
                    </p>
                    <p>
                      Company: {application.job?.company || "Not available"}
                    </p>
                    <p>
                      Cover Letter: {application.coverLetter || "No cover letter"}
                    </p>
                    <p>
                      Status: <strong>{application.status}</strong>
                    </p>

                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      <button
                        onClick={() =>
                          updateApplicationStatus(application._id, "Accepted")
                        }
                        disabled={application.status === "Accepted"}
                        style={{
                          ...buttonStyle(false),
                          background: "#dcfce7",
                          color: "#166534",
                        }}
                      >
                        Accept
                      </button>

                      <button
                        onClick={() =>
                          updateApplicationStatus(application._id, "Rejected")
                        }
                        disabled={application.status === "Rejected"}
                        style={{
                          ...buttonStyle(false),
                          background: "#fee2e2",
                          color: "#b91c1c",
                        }}
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
}

export default EmployerDashboard;
