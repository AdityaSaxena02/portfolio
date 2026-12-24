import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface ProjectItem {
  number: string;
  title: string;
  category: string;
  description: string;
  tools: string;
  image: string;
  alt: string;
}

const projects: ProjectItem[] = [
  {
    number: "01",
    title: "AI Coding SaaS Platform",
    category: "Full-Stack AI · GenAI",
    description:
      "AI-powered code generation platform inspired by Lovable/Bolt.new with RAG over a vector database, Spring Security 6 + JWT/RBAC, Swagger/OpenAPI, Actuator observability, Docker, and Kubernetes orchestration.",
    tools:
      "Spring Boot, Spring AI, Hibernate, RAG, Vector DB, Spring Security 6, JWT, RBAC, MySQL/PostgreSQL, Docker, Kubernetes",
    image: "/images/project-ai-saas.jpg",
    alt: "AI Coding SaaS Platform architecture illustration",
  },
  {
    number: "02",
    title: "Multilingual AI Chatbot System",
    category: "Microservices & AI",
    description:
      "Microservices chatbot supporting real-time conversations in 5+ languages via OpenAI GPT APIs (tested with 50+ users), 100+ async Kafka events across 4+ Dockerized services, and 40% lower response latency.",
    tools:
      "Java, Spring Boot, Apache Kafka, OpenAI GPT APIs, Docker, Distributed Error Handling",
    image: "/images/project-chatbot.jpg",
    alt: "Multilingual AI Chatbot System illustration",
  },
  {
    number: "03",
    title: "Edward Jones Microservices",
    category: "Enterprise Platform · Accenture",
    description:
      "7 Spring Boot microservices supporting real-time & batch document workflows with REST & Kafka, MongoDB request tracking, OpenText & Azure Blob Storage, 55-min Redis JWT caching, and Splunk/Dynatrace tracing.",
    tools:
      "Spring Boot, Apache Kafka, MongoDB, Redis, OpenText, Azure Blob Storage, Splunk, Dynatrace, Jenkins, CloudBees",
    image: "/images/project-edward-jones.jpg",
    alt: "Distributed cloud microservices architecture illustration",
  },
  {
    number: "04",
    title: "Allstate Policy & Claims Suite",
    category: "Enterprise Insurance · Accenture",
    description:
      "Onboarded RV & Condo Lines of Business on Java 8/Spring Boot/Oracle. Built a reusable Spring MVC validation API (10,000+ invoices/day), Kafka eSign notifications, MVR auto-population (-10% manual entry), and 200+ bug fixes.",
    tools:
      "Java 8, Spring Boot, Spring MVC, Oracle, Apache Kafka, REST APIs, LexisNexis Integration",
    image: "/images/project-allstate.jpg",
    alt: "Automated insurance policy and claims workflow illustration",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (!box.length) return;
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      const padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = Math.max(
        0,
        rect.width * box.length - (rectLeft + parentWidth) + padding
      );
    }

    setTranslateX();

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project) => (
            <div className="work-box" key={project.number}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.number}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <p className="work-desc">{project.description}</p>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.alt} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
