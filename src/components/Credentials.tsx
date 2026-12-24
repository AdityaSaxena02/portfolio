import { MdVerified, MdEmojiEvents } from "react-icons/md";
import "./styles/Credentials.css";

interface CredentialItem {
  title: string;
  issuer: string;
  badge: string;
  type: "cert" | "award";
}

const credentials: CredentialItem[] = [
  {
    title: "Claude Certified Developer – Foundations (CCDV-F)",
    issuer: "Anthropic",
    badge: "AI Certification",
    type: "cert",
  },
  {
    title: "GH-300: GitHub Copilot",
    issuer: "Microsoft Certified",
    badge: "AI Dev Certification",
    type: "cert",
  },
  {
    title: "AZ-900: Azure Fundamentals",
    issuer: "Microsoft Certified",
    badge: "Cloud Certification",
    type: "cert",
  },
  {
    title: "Python Programming",
    issuer: "E and ICT Academy, IIT Kanpur",
    badge: "Course Certificate",
    type: "cert",
  },
  {
    title: "Bright Beginners Award",
    issuer: "Accenture Celebrates Excellence",
    badge: "Recognition",
    type: "award",
  },
];

const Credentials = () => {
  return (
    <div className="credentials-section section-container" id="credentials">
      <div className="credentials-container">
        <h2>
          Awards <span>&amp;</span>
          <br /> Certifications
        </h2>
        <div className="credentials-grid">
          {credentials.map((item, index) => (
            <div className="credential-card" key={index}>
              <div className="credential-header">
                <span className="credential-icon">
                  {item.type === "award" ? <MdEmojiEvents /> : <MdVerified />}
                </span>
                <span className="credential-badge">{item.badge}</span>
              </div>
              <h4>{item.title}</h4>
              <p>{item.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Credentials;
