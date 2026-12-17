import Section from "@/components/Section";
import ExperienceItem from "./ExperienceItem";
import Timeline from "./Timeline";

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

const headingClass = "mb-6 font-display text-3xl tracking-tight md:text-4xl";

export default function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <Timeline>
        {experiences.map((exp) => (
          <ExperienceItem key={exp.period} {...exp} />
        ))}
      </Timeline>

      <div className="mt-24 grid gap-x-16 gap-y-16 md:grid-cols-2">
        <div>
          <h3 className={headingClass}>Education</h3>
          {education.map((item) => (
            <div key={item.period} className="border-t py-5">
              <p className="text-lg font-medium">{item.role}</p>
              <p className="mt-1 text-muted-foreground">{item.company}</p>
              <p className="mt-1 text-muted-foreground">{item.period}</p>
            </div>
          ))}
        </div>

        <div>
          <h3 className={headingClass}>Certifications</h3>
          <ul>
            {certifications.map((name) => (
              <li key={name} className="border-t py-4">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
