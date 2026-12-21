import type { Experience } from "~/types/Experience";

export const experiences: (Experience & {
  roleNl: string;
  descriptionNl: string;
})[] = [
  {
    company: "Hensen Technologies",
    role: "Owner",
    roleNl: "Eigenaar",
    descriptionNl:
      "Ik ben Hensen Technologies begonnen voor het onderhoud en de verdere ontwikkeling van bestaande Laravel-applicaties.",
    start: "Aug 2026",
    end: "Present",
    description:
      "Setting up my own software business, including the website, business administration, and bookkeeping.",
  },
  {
    company: "Sogeti",
    role: "Cloud & Development Graduation Intern",
    roleNl: "Afstudeerstagiair Cloud & Development",
    descriptionNl:
      "Bij Sogeti vergelijk ik twee manieren om Java-microservices uit te rollen. Met k6 meet ik op AWS hoe snel de applicatie reageert en hoeveel geheugen en CPU ze gebruikt, met en zonder containers.",
    start: "Sep 2026",
    end: "Present",
    description:
      "Researching traditional and containerized deployments of Java microservices. Set up AWS test infrastructure with EC2 and RDS for Spring Boot services and designed test scenarios to compare response times, resource usage, and deployment behaviour using k6.",
  },
  {
    company: "80s Interactive",
    role: "Full-stack Developer",
    roleNl: "Fullstackontwikkelaar",
    descriptionNl:
      "Naast mijn studie bouwde ik webapps met Laravel en Nuxt en koppelde ik onder meer Exact Online. Ik beheerde ook PHP-servers, GitLab-pipelines en webshops in Magento en WordPress.",
    start: "Sep 2022",
    end: "Feb 2026",
    description:
      "Developed and maintained Laravel and Nuxt.js applications based on functional requirements and feedback. Built REST APIs and integrations, including Exact Online, and worked with MySQL and MariaDB. Set up GitLab CI/CD pipelines, configured PHP servers, and maintained Magento 2 and WordPress websites and webshops.",
  },
  {
    company: "80s Interactive",
    role: "Cloud & DevOps Intern",
    roleNl: "Stagiair Cloud & DevOps",
    descriptionNl:
      "Met Ansible automatiseerde ik de inrichting van Linux-servers op DigitalOcean. Via GitLab CI/CD kon ik wijzigingen in PHP-versies, gebruikers en certificaten op meerdere servers doorvoeren.",
    start: "Feb 2024",
    end: "Jul 2024",
    description:
      "Automated Linux and web server setup on DigitalOcean using Ansible, including users, PHP versions, extensions, and SSL certificates. Connected Ansible to GitLab CI/CD for configuration updates and deployments, and used DigitalOcean Load Balancers when deploying a WordPress environment.",
  },
  {
    company: "Brick Zero",
    role: "Front-end Developer Intern",
    roleNl: "Stagiair frontendontwikkeling",
    descriptionNl:
      "Ik werkte ontwerpen uit in HTML, CSS en JavaScript en onderhield WordPress-sites en webshops.",
    start: "Sep 2020",
    end: "Feb 2021",
    description:
      "Built frontend components from designs using HTML, CSS, and JavaScript. Updated and maintained WordPress websites and webshops.",
  },
  {
    company: "80s Interactive",
    role: "Full-stack Developer Intern",
    roleNl: "Stagiair fullstackontwikkeling",
    descriptionNl:
      "Ik bouwde een websitebouwer met Laravel en gebruikte jQuery voor de interactieve onderdelen van de editor.",
    start: "Feb 2020",
    end: "Jul 2020",
    description:
      "Built a website builder with Laravel for the backend and jQuery for interactive frontend features.",
  },
];
