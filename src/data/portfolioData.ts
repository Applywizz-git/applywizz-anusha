export const personalInfo = {
  name: "ANUSHA YELAMA",
  title: "Cloud & DevOps Engineer",
  location: "Indianapolis, IN, USA",
  phone: "+1 (980) 895-1248",
  email: "anushayelama1@gmail.com",
  portfolio: "#",
  resumeUrl: "/resume.pdf"
};

export const typedTitles = [
  "Cloud & DevOps Engineer",
  "Azure & AWS Specialist",
  "Infrastructure as Code Expert",
  "CI/CD Automation Engineer",
  "DevSecOps Professional"
];

export const professionalSummary = "Results-driven Cloud & DevOps Engineer with 3+ years of experience automating and securing multi-cloud environments across healthcare and financial domains. Specialized in Azure, AWS, Terraform, and Kubernetes for building scalable, compliant, and cost-efficient systems. Proven expertise in IaC, CI/CD, and DevSecOps with strong focus on HIPAA and SOX compliance. Passionate about driving cloud modernization and continuous delivery excellence.";

export const coreCompetencies = [
  "Cloud Architecture (Azure, AWS)",
  "Infrastructure as Code (Terraform, Ansible)",
  "CI/CD Automation",
  "Docker & Kubernetes",
  "DevSecOps & Compliance",
  "Monitoring & Observability",
  "Python & Bash Scripting",
  "Cloud Cost Optimization"
];

export const technicalSkills = {
  "Cloud Platforms": "Microsoft Azure (App Services, AKS, Functions, Key Vault, Monitor, Blob Storage, SQL), AWS (EC2, S3, Lambda, IAM, RDS, CloudWatch)",
  "Automation & IaC": "Terraform, Ansible, Docker, Kubernetes, Helm",
  "Source Control": "Jenkins, Azure Pipelines, Git, GitHub, Bitbucket",
  "Programming & Scripting": "Python, Bash, PowerShell, YAML",
  "Monitoring & Logging": "Prometheus, Grafana, ELK, CloudWatch, Azure Monitor, Application Insights",
  "Security & Compliance": "IAM, RBAC, Key Vault, SSL/TLS, Secrets Manager, DevSecOps, HIPAA, SOX",
  "Databases & Storage": "Azure SQL, MySQL, PostgreSQL, MongoDB, S3, Blob Storage",
  "Methodologies": "Agile/Scrum, Infrastructure as Code, GitOps, Site Reliability Engineering"
};

export const experience = [
  {
    title: "Cloud & DevOps Engineer",
    company: "Cigna Healthcare, USA",
    period: "Jun 2024 - Present",
    achievements: [
      "Designed and deployed a HIPAA-compliant Azure infrastructure using Terraform and Azure DevOps, cutting provisioning time by 65% and ensuring every resource aligned with healthcare security and audit requirements.",
      "Automated real-time data synchronization between clinical and analytics systems using Azure Functions and AWS Lambda, reducing manual data refresh tasks by 60% and improving patient record accuracy.",
      "Strengthened security compliance by integrating SAST, DAST, and dependency scans in GitHub Actions, identifying vulnerabilities earlier and reducing post-deployment security issues by 40%.",
      "Containerized core EHR and claims APIs using Docker and AKS, improving deployment reliability by 35% and enabling faster rollbacks with Helm-based version management.",
      "Created Grafana and Azure Monitor dashboards to track claim latency and container performance, helping operations detect and resolve anomalies 25% faster and maintain consistent response times.",
      "Protected PHI data through Azure Key Vault and AWS Secrets Manager, automating key rotation cycles and enforcing encryption-in-transit, which reduced manual key maintenance efforts by 70%.",
      "Configured KEDA-driven autoscaling and load balancing for compute clusters, allowing the system to handle spikes during claim processing with no downtime and saving roughly 30% on cloud costs during low usage hours.",
      "Collaborated with security and compliance teams on Azure Policy audits and CIS benchmark reviews, achieving 100% compliance with internal governance standards."
    ]
  },
  {
    title: "Cloud Engineer",
    company: "DXC Technologies, Bangalore, India",
    period: "Jun 2021 - Dec 2022",
    achievements: [
      "Migrated legacy payment and claims applications to Azure App Services and Azure SQL, improving transaction speed by 22% and achieving 99.8% availability for customer-facing systems.",
      "Developed Terraform templates to automate cloud provisioning for new banking environments, reducing setup time from 5 hours to under 40 minutes and ensuring consistent compliance tagging across deployments.",
      "Built and maintained Jenkins CI/CD pipelines integrated with Azure DevOps, which decreased manual release effort by 65% and standardized delivery for more than 12 microservices.",
      "Enhanced application security by integrating SonarQube static analysis and Trivy image scans, detecting critical vulnerabilities early and improving SOX audit readiness scores by 30%.",
      "Implemented Azure AD RBAC and conditional access rules to secure internal payment APIs, lowering unauthorized access alerts by 40% and improving audit traceability for identity management.",
      "Designed Azure Monitor dashboards and custom alerts to track transaction latency and error rates, enabling operations to resolve issues 30% faster and prevent payment delays during high-volume periods.",
      "Configured Azure Recovery Vaults for automated backups of insurance and policy data, achieving zero data loss during quarterly disaster-recovery drills and meeting regulatory recovery objectives."
    ]
  },
  {
    title: "Cloud Operations Intern",
    company: "Bharath Cloud, Hyderabad, India",
    period: "Jan 2021 - Jun 2021",
    achievements: [
      "Collaborated with network, security, and database teams to align infrastructure designs with compliance and cost governance objectives.",
      "Assisted in deploying test and development environments on Azure and AWS, improving environment readiness and reducing setup time for project teams by 25%.",
      "Created simple PowerShell and Python scripts to automate VM provisioning and storage cleanup, cutting repetitive manual work by over 50% during lab environment maintenance.",
      "Helped configure Jenkins build jobs for internal projects, supporting automated builds and reducing integration issues between developer teams by 20%.",
      "Supported senior engineers in managing Terraform templates for infrastructure setup, ensuring consistent configuration across test environments and improving deployment accuracy.",
      "Monitored system health using Azure Monitor and CloudWatch dashboards, helping detect performance issues early and minimizing test environment downtime.",
      "Documented deployment steps, pipeline processes, and troubleshooting guides, which enhanced onboarding efficiency for new interns and improved task turnaround by 30%."
    ]
  }
];

export const projects = [
  {
    title: "Cloud-Based Risk & Fraud Analytics Platform",
    description: [
      "Worked on building a risk and fraud detection pipeline that collected and analyzed financial transactions in real time using Azure Data Factory, Databricks, and AWS Lambda, helping the analytics team flag anomalies faster.",
      "Automated the setup of analytics infrastructure with Terraform and connected CI/CD through Azure DevOps, which reduced deployment issues and cut environment setup time by around 70%.",
      "Created custom Grafana dashboards using data from Azure Monitor and CloudWatch, giving risk analysts live visibility into transaction spikes and reducing investigation turnaround time by 30%."
    ]
  },
  {
    title: "Cloud-Native Patient Data Integration System",
    description: [
      "Helped design a secure data processing workflow using Azure Functions, Event Grid, and Blob Storage to bring together patient information from EHR and wearable IoT devices in near real time.",
      "Configured Azure Key Vault, Private Endpoints, and RBAC to manage PHI data securely, automating encryption key updates and supporting full compliance with HIPAA requirements.",
      "Deployed containerized microservices on AKS using GitHub Actions pipelines, improving release reliability and achieving steady uptime of about 99.9% for patient data APIs."
    ]
  }
];

export const education = [
  {
    degree: "Master of Science in Computer Science",
    institution: "University of Central Missouri, USA",
    period: "Jan 2023 - May 2024"
  },
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Annamacharya Institute of Technology, Rajampet, India",
    period: "Aug 2017 - Jun 2021"
  }
];

export const certifications = [
  "Continuous Integration and Continuous Deployment - LinkedIn Learning",
  "Docker and Kubernetes for Developers - Coursera",
  "DevOps Foundations: Lean and Agile - LinkedIn Learning",
  "Cloud Infrastructure and Services - Coursera",
  "Monitoring and Observability with Prometheus and Grafana - LinkedIn Learning"
];

export const stats = [
  { label: "Years Experience", value: 3, suffix: "+" },
  { label: "Projects Completed", value: 12, suffix: "+" },
  { label: "Certifications", value: 5, suffix: "" },
  { label: "Cloud Platforms", value: 2, suffix: "" }
];
