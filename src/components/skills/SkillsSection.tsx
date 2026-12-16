import PageSection from "@/components/PageSection";
import SkillsGroup, { Skill } from "./SkillsGroup";
import { LuDrama, LuMessagesSquare, LuWorkflow } from "react-icons/lu";
import {
  SiCypress,
  SiDocker,
  SiDotnet,
  SiGithubactions,
  SiJavascript,
  SiNextdotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSharp,
  SiTailwindcss,
  SiTypescript,
  SiUipath,
  SiVitest,
} from "react-icons/si";
import { VscAzureDevops } from "react-icons/vsc";

const groups: { title: string; items: Skill[] }[] = [
  {
    title: "Testing",
    items: [
      {
        name: "Playwright",
        logo: LuDrama,
        description: "End-to-end test automation in TypeScript.",
      },
      {
        name: "Cypress",
        logo: SiCypress,
        description: "Automated web tests running in CI.",
      },
      {
        name: "Postman",
        logo: SiPostman,
        description: "REST and GraphQL API testing.",
      },
      {
        name: "Vitest",
        logo: SiVitest,
        description: "Unit testing for TypeScript projects.",
      },
    ],
  },
  {
    title: "Back-end",
    items: [
      {
        name: "C#",
        logo: SiSharp,
        description: "Object-oriented programming and backend development.",
      },
      {
        name: ".NET",
        logo: SiDotnet,
        description:
          "APIs and services with ASP.NET Core and Entity Framework.",
      },
      {
        name: "Python",
        logo: SiPython,
        description: "Scripting and data analysis.",
      },
      {
        name: "PostgreSQL",
        logo: SiPostgresql,
        description: "Relational database querying and modeling.",
      },
      {
        name: "Service Bus",
        logo: LuMessagesSquare,
        description: "Asynchronous messaging between microservices.",
      },
    ],
  },
  {
    title: "Automation",
    items: [
      {
        name: "UiPath",
        logo: SiUipath,
        description: "RPA for repetitive business processes.",
      },
      {
        name: "Power Automate",
        logo: LuWorkflow,
        description: "Cloud and desktop flows across Microsoft 365.",
      },
    ],
  },
  {
    title: "DevOps",
    items: [
      {
        name: "Azure DevOps",
        logo: VscAzureDevops,
        description: "Test management, boards and pipelines.",
      },
      {
        name: "GitHub Actions",
        logo: SiGithubactions,
        description: "CI pipelines that run automated tests.",
      },
      {
        name: "Docker",
        logo: SiDocker,
        description: "Containerization for consistent environments.",
      },
    ],
  },
  {
    title: "Front-end",
    items: [
      {
        name: "TypeScript",
        logo: SiTypescript,
        description: "Typed JavaScript for apps and test suites.",
      },
      {
        name: "JavaScript",
        logo: SiJavascript,
        description: "Modern ES6+ web development.",
      },
      {
        name: "React",
        logo: SiReact,
        description: "Component-based UI development.",
      },
      {
        name: "Next.js",
        logo: SiNextdotjs,
        description: "App Router, Server Components and SEO.",
      },
      {
        name: "Tailwind CSS",
        logo: SiTailwindcss,
        description: "Utility-first styling for responsive UI.",
      },
    ],
  },
];

export default function SkillsSection() {
  return (
    <PageSection title="Skills">
      {groups.map((group) => (
        <SkillsGroup key={group.title} {...group} />
      ))}
    </PageSection>
  );
}
