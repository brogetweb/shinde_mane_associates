
import useCases from "../hooks/useCases";
import Loader from "../components/common/Loader";
import CasesAnalytics from "../components/cases/CasesAnalytics";

export default function CaseAnalytics() {
  const {
    cases = [],
    loading,
    error,
    fetchCases,
  } = useCases();

  if (loading && !cases.length) {
    return <Loader text="Loading case analytics..." />;
  }

  return (
    <section className="page-section case-analytics-page">

      <div className="page-heading-row">
        <div>
          <p className="page-eyebrow">LEGAL PERFORMANCE</p>

          <h1>Cases Analytics</h1>

          <p className="page-description">
            Monitor case registrations, case status, practice
            categories and upcoming hearing schedules.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={fetchCases}
          disabled={loading}
        >
          Refresh Analytics
        </button>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      <CasesAnalytics cases={cases} />

    </section>
  );
}
