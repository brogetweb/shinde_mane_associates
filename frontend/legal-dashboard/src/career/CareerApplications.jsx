import { BriefcaseBusiness, Construction } from "lucide-react";

export default function CareerApplications() {
  return (
    <section className="page-section">
      <div className="page-heading-row">
        <div>
          <p className="page-eyebrow">PEOPLE & RECRUITMENT</p>
          <h1>Career Applications</h1>
          <p className="page-description">
            Manage applications submitted through the firm's website.
          </p>
        </div>
      </div>

      <div className="panel coming-soon-panel">
        <div className="coming-soon-icon">
          <BriefcaseBusiness size={28} />
        </div>

        <h2>Career Management</h2>

        <p>
          This section is ready for integration with your NestJS
          CareerApplicationsModule. Applicant records, CV previews,
          application status and interview scheduling can be connected here.
        </p>

        <span>
          <Construction size={15} />
          Awaiting career applications API integration
        </span>
      </div>
    </section>
  );
}