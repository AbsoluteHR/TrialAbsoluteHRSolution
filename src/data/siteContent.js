import {
  BriefcaseBusiness,
  Clock3,
  Factory,
  HeartHandshake,
  Leaf,
  LockKeyhole,
  Network,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  WalletCards,
} from "@lucide/astro";

export const services = [
  {
    title: "Labour Law Consulting",
    summary:
      "Practical advice and documentation support across Central and State labour laws.",
    icon: Scale,
    whatItMeans:
      "Labour law consulting involves guiding businesses through complex employment laws and regulations to help ensure compliance and protect employee rights.",
    whatWeProvide:
      "We offer expert advice and documentation support on Central and State labour laws, including minimum-wage regulations, the Factories Act, the Industrial Disputes Act, and other applicable laws.",
    benefit:
      "This can help you avoid penalties and legal disputes while maintaining a fair and safe workplace that complies with applicable requirements.",
  },
  {
    title: "Payroll Processing",
    summary:
      "Monthly salary calculations, deductions, payslips, and related statutory filings.",
    icon: WalletCards,
    whatItMeans:
      "Payroll processing involves administering employee salaries, deductions, tax withholdings, and net pay each month.",
    whatWeProvide:
      "We handle end-to-end payroll tasks, including salary calculations, TDS, PF/ESI deductions, payslips, and statutory filings.",
    benefit:
      "This can reduce the administrative burden and help minimise processing errors, supporting accurate and timely employee payments.",
  },
  {
    title: "Compensation & Benefits",
    summary:
      "Pay structures, incentive plans, and benefits tailored to business needs.",
    icon: HeartHandshake,
    whatItMeans:
      "Compensation and benefits involve designing employee pay and benefits to align with company goals and employee expectations.",
    whatWeProvide:
      "We help design competitive pay structures, incentive plans, and benefits packages suited to your business needs.",
    benefit:
      "These services can help you attract and retain talent, support employee satisfaction, and maintain compliance with tax and labour laws.",
  },
  {
    title: "Statutory Compliance (EPF, ESI, etc.)",
    summary:
      "Documentation, submissions, inspections, and deadlines for applicable obligations.",
    icon: ShieldCheck,
    whatItMeans:
      "Statutory compliance means meeting legal requirements such as those related to the Provident Fund, ESI, and other labour laws.",
    whatWeProvide:
      "We manage documentation, submissions, inspections, and deadlines for applicable statutory contributions and returns.",
    benefit:
      "This support can help you meet legal requirements, avoid fines and penalties, and build trust with employees and regulators.",
  },
  {
    title: "Administrative HR Consultancy",
    summary:
      "Support for employee records, onboarding, HR policies and administration.",
    icon: BriefcaseBusiness,
    whatItMeans:
      "Administrative HR consultancy supports routine HR functions such as record-keeping, onboarding, and HR policy management.",
    whatWeProvide:
      "We assist with documentation, HRIS usage, employee records, benefits administration, and process audits.",
    benefit:
      "This support can streamline HR operations, support compliance, and free you to focus on strategic HR goals.",
  },
  {
    title: "Recruitment and Staffing Solutions",
    summary:
      "Permanent, contractual, and project-based recruitment across a range of roles.",
    icon: Network,
    whatItMeans:
      "Manpower placement involves sourcing, screening, and recruiting candidates for open positions within your organisation.",
    whatWeProvide:
      "We offer customised hiring solutions for core and non-core sectors, filling roles from entry level to senior level across MNCs, SMEs, and companies in the FMCG, IT, and engineering sectors. Our offerings include permanent, contractual, and project-based staffing.",
    benefit:
      "This support can reduce hiring time and improve candidate quality, allowing you to focus on core business functions.",
  },
  {
    title: "Factory Licence Consulting",
    summary:
      "Assistance with new factory licences, renewals, modifications, and inspections.",
    icon: Factory,
    whatItMeans:
      "Factory licence consulting helps industrial operations comply with legal requirements under the Factories Act.",
    whatWeProvide:
      "We manage the process of applying for new licences, renewals, and modifications, and provide support during inspections.",
    benefit:
      "This support can help you meet applicable requirements, reduce the risk of operational interruptions, and build stakeholder trust.",
  },
  {
    title: "Air & Water Pollution Compliance",
    summary:
      "Clearances, renewals, and required reporting to State Pollution Control Boards.",
    icon: Leaf,
    whatItMeans:
      "Businesses must comply with pollution control laws governing air emissions, water use, and wastewater discharge, as regulated by environmental authorities.",
    whatWeProvide:
      "We support clearance and renewal applications and required reporting to the State Pollution Control Boards to help businesses meet applicable environmental requirements.",
    benefit:
      "This support can help reduce the risk of environmental penalties, limit operational risks, and strengthen your sustainability credentials.",
  },
];

export const strengths = [
  {
    title: "Multi-Domain Expertise",
    icon: Network,
    whatItMeans:
      "Our team has experience across several industries, including manufacturing, IT, healthcare, and logistics.",
    whatWeProvide:
      "We develop customised HR strategies and compliance practices that align with the unique demands of each sector.",
    benefit:
      "You receive practical, industry-specific solutions that are relevant to your business.",
  },
  {
    title: "Tailored Solutions",
    icon: SlidersHorizontal,
    whatItMeans:
      "We do not take a one-size-fits-all approach. We tailor our services to your company's size, goals, and workforce.",
    whatWeProvide:
      "We create personalised service packages to address your specific HR, compliance, and operational challenges.",
    benefit:
      "You receive the level of support you need without paying for unnecessary services.",
  },
  {
    title: "Compliance-Centric Approach",
    icon: ShieldCheck,
    whatItMeans:
      "We keep up to date with relevant employment laws and HR regulations to help minimise your legal and financial risks.",
    whatWeProvide:
      "We monitor labour law updates, support timely statutory filings, and help you prepare for audits.",
    benefit:
      "This approach can help you maintain compliance and reduce the risk of fines or operational disruptions.",
  },
  {
    title: "Timely & Efficient Delivery",
    icon: Clock3,
    whatItMeans:
      "We understand the value of your time and business continuity.",
    whatWeProvide:
      "We aim to provide prompt turnaround on payroll, licensing, recruitment, and compliance reports.",
    benefit:
      "You can focus on your core business while we work to minimise HR delays and administrative bottlenecks.",
  },
  {
    title: "Strict Confidentiality",
    icon: LockKeyhole,
    whatItMeans:
      "We take data security seriously and operate with complete discretion.",
    whatWeProvide:
      "We follow secure data-handling protocols and confidentiality requirements to protect sensitive information.",
    benefit:
      "You can trust us to handle your company's and employees' data with integrity and care.",
  },
];

export const industries = [
  { title: "Manufacturing", icon: Factory },
  { title: "Information Technology", icon: Network },
  { title: "Healthcare", icon: HeartHandshake },
  { title: "Logistics", icon: BriefcaseBusiness },
  { title: "FMCG", icon: WalletCards },
  { title: "Engineering", icon: Scale },
];
