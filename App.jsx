import { useState } from "react";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError("");
    setData(null);
  };

  const uploadPDF = async () => {
    if (!file) {
      setError("Please upload a PDF first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setError("");

      const response = await axios.post(
        "http://localhost:8000/extract-payroll",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Payroll PDF Extraction</h1>
        <p style={styles.subtitle}>
          Upload a payroll statement PDF and view the extracted structured data.
        </p>

        <div style={styles.uploadRow}>
          <input type="file" accept="application/pdf" onChange={handleFileChange} />
          <button onClick={uploadPDF} style={styles.button} disabled={loading}>
            {loading ? "Processing..." : "Upload & Extract"}
          </button>
        </div>

        {error && <p style={styles.error}>Error: {error}</p>}

        {data && (
          <div style={styles.results}>
            <section style={styles.section}>
              <h2 style={styles.sectionTitle}>Employee Details</h2>
              <pre style={styles.box}>
                {JSON.stringify(data.employee_details, null, 2)}
              </pre>
            </section>

            <section style={styles.section}>
              <h2 style={styles.sectionTitle}>Summary</h2>
              <pre style={styles.box}>
                {JSON.stringify(data.summary, null, 2)}
              </pre>
            </section>

            <section style={styles.section}>
              <h2 style={styles.sectionTitle}>Work Entries</h2>
              <pre style={styles.boxLong}>
                {JSON.stringify(data.work_entries, null, 2)}
              </pre>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f6fb",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px 10px",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "960px",
    background: "#ffffff",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
    padding: "24px 28px",
  },
  title: {
    fontSize: "26px",
    fontWeight: 700,
    color: "#1e293b",
    marginBottom: "4px",
  },
  subtitle: {
    fontSize: "14px",
    color: "#64748b",
    marginBottom: "20px",
  },
  uploadRow: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
    marginBottom: "16px",
    flexWrap: "wrap",
  },
  button: {
    padding: "10px 18px",
    background: "#2563eb",
    color: "#ffffff",
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 500,
  },
  error: {
    color: "#dc2626",
    fontSize: "14px",
    marginTop: "4px",
  },
  results: {
    marginTop: "24px",
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "18px",
  },
  section: {},
  sectionTitle: {
    fontSize: "18px",
    color: "#0f172a",
    marginBottom: "8px",
  },
  box: {
    background: "#f8fafc",
    borderRadius: "10px",
    padding: "12px",
    fontSize: "13px",
    overflowX: "auto",
  },
  boxLong: {
    background: "#f8fafc",
    borderRadius: "10px",
    padding: "12px",
    fontSize: "13px",
    maxHeight: "320px",
    overflowY: "auto",
    overflowX: "auto",
  },
};

export default App;
