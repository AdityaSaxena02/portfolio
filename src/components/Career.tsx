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
                <h4>B.Tech, ECE (SGPA: 8.2)</h4>
                <h5>ABES Engineering College · Ghaziabad, UP</h5>
              </div>
              <h3>2018</h3>
            </div>
            <p>
              Bachelor of Technology in Electronics and Communication
              Engineering (2018–2022). Coursework: Object-Oriented Programming,
              Data Structures &amp; Algorithms, Operating Systems, Discrete
              Mathematics, Digital Logic Design, DBMS, and Microprocessors.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Analyst · Allstate Insurance</h4>
                <h5>Accenture · Gurugram, India</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Onboarded 2 new Lines of Business (RV &amp; Condo) on a Java 8,
              Spring Boot &amp; Oracle policy platform. Engineered a reusable
              Spring MVC validation API handling 10,000+ invoices/day, automated
              Kafka eSign notifications, reduced agent entry by 10% via MVR
              auto-population, investigated LexisNexis payment disputes,
              partnered with 30+ stakeholders, and resolved 200+ legacy bugs.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Analyst · Edward Jones</h4>
                <h5>Accenture · Gurugram, India</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Developed and maintained 7 Spring Boot microservices across
              real-time and batch workflows using REST &amp; Apache Kafka. Built
              a MongoDB request-tracking service, integrated OpenText &amp;
              Azure Blob Storage with 55-minute Redis JWT caching, sped up RCA
              with Splunk &amp; Dynatrace, raised code quality via SonarQube,
              Checkstyle, PMD &amp; GitHub Copilot, managed Jenkins/CloudBees
              CI/CD, and drove Agile ceremonies for a 20+ member team in JIRA
              with Atlassian Rovo AI support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
