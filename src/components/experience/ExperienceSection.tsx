import PageSection from "@/components/PageSection";
import ExperienceItem from "./ExperienceItem";

const experiences = [
  {
    role: "Software Developer",
    period: "2026 — current",
    company: "Safran Cabin · São José dos Campos, Brazil",
    highlights: [
      "Develop process automation for the engineering team with Power Automate and UiPath, replacing manual, repetitive tasks.",
      "Build workflows that integrate SharePoint, Outlook, Excel and Power BI, covering notifications, review routing, reporting and error monitoring.",
    ],
  },
  {
    role: "Junior Software Developer",
    period: "2025 — 2026",
    company: "TMB · São José dos Campos, Brazil",
    highlights: [
      "Developed backend APIs for third-party integrations and internal chatbot systems.",
      "Architected cron jobs for financial validation that manage the lifecycle of renegotiation slips (boletos).",
      "Implemented asynchronous messaging between internal microservices with Service Bus.",
      "Built Next.js interfaces to control provider activation, preventing incorrect automated triggers.",
      "Developed negotiation and settlement simulators that apply business rules for compliance in debt recovery.",
      "Wrote end-to-end tests alongside feature development.",
    ],
  },
  {
    role: "Software Quality Assurance Tester",
    period: "2024 — 2025",
    company: "TMB · São José dos Campos, Brazil",
    highlights: [
      "Developed and maintained automated tests with Cypress and Playwright, integrated with CI/CD in Azure Pipelines and GitHub Actions.",
      "Ran API integration tests for REST and GraphQL services with Postman, plus performance and load tests.",
      "Performed functional, regression and exploratory testing of user stories in Azure DevOps.",
      "Validated CRM, financial systems and web portals end to end, and joined requirements refinement to ensure test coverage.",
    ],
  },
];

const education = [
  {
    role: "Systems Analysis and Development",
    period: "2025 — 2027",
    company: "Bachelor of Technology · Faculdade Vanguarda",
  },
];

const certifications = [
  "RPA Developer Foundation",
  "API Beginner Learning Path",
  "FCF - Introduction to the Threat Landscape 2.0",
  "Python para Dados: primeiros passos",
  "Pensamento computacional: fundamentos da computação e lógica de programação",
];

const headingClass =
  "mb-6 mt-12 font-tech text-2xl font-semibold tracking-tight";

export default function ExperienceSection() {
  return (
    <PageSection title="Experience">
      <h2 className="sr-only">Work</h2>
      <ol>
        {experiences.map((exp) => (
          <ExperienceItem key={exp.period} {...exp} />
        ))}
      </ol>

      <h2 className={headingClass}>Education</h2>
      <ol>
        {education.map((item) => (
          <ExperienceItem key={item.period} {...item} />
        ))}
      </ol>

      <h2 className={headingClass}>Certifications</h2>
      <ul className="border-t">
        {certifications.map((name) => (
          <li key={name} className="border-b py-4">
            {name}
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
