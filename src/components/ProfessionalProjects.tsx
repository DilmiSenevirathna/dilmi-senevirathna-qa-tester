import { ExternalLink, Github, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import intajVideoAsset from "@/assets/browserstack-intaj-mobile-testing.mp4.asset.json";
import mablVideoAsset from "@/assets/mabl-trainer-demo-real.mp4.asset.json";

const professionalProjects = [
  {
    title: "Sufra OS - Full Performance Testing Project",
    description:
      "This project helped me strengthen my skills in ensuring software reliability, responsiveness, and stability under varying user loads.",
    videoUrl: `${import.meta.env.BASE_URL}videos/sufra_os.webm`,
    videoType: "video/webm",
    thumbnail: `${import.meta.env.BASE_URL}thumbnails/sufra_os_thumb.jpg`,
    reportUrl: "https://dilsenevirathna.github.io/Sufra_OS_Full-Testing-Project/index.html",
    github: "https://github.com/DilSenevirathna/Sufra_OS_Full-Testing-Project",
    workedOn: [
      "Designed and executed load and stress tests using Apache JMeter",
      "Measured response time, throughput, and error rate under different conditions",
      "Analyzed performance bottlenecks and suggested improvements",
      "Created detailed performance reports to visualize results and insights",
    ],
    learnings: [
      "Improved understanding of performance testing lifecycle",
      "Learned to interpret metrics to evaluate system health",
      "Strengthened analytical mindset in identifying and solving performance issues",
    ],
  },
  {
    title: "ArivPay Sign-Up Process - Playwright Test Automation",
    description:
      "This project helped me strengthen my skills in UI automation, test design, and validation of multi-step registration workflows — key areas in ensuring a smooth and reliable user experience.",
    videoUrl: `${import.meta.env.BASE_URL}videos/ariv_pay.webm`,
    videoType: "video/webm",
    thumbnail: `${import.meta.env.BASE_URL}thumbnails/ariv_pay_thumb.jpg`,
    reportUrl: "https://dilsenevirathna.github.io/ArivPay_SignUp_process_PlaywrightsTest/",
    github: "https://github.com/DilSenevirathna/ArivPay_SignUp_process_PlaywrightsTestrepo",
    workedOn: [
      "Automated the four-step registration process of ArivPay using Playwright",
      "Validated input fields, error handling, and user feedback messages",
      "Implemented end-to-end tests covering both valid and invalid scenarios",
      "Designed test structure and scripts following the Page Object Model (POM) for scalability",
      "Generated and hosted test execution reports using GitHub Pages",
      "Tools: Playwright, TypeScript/JavaScript, GitHub Actions, HTML Reports",
    ],
    learnings: [
      "Enhanced understanding of modern automation frameworks",
      "Practiced modular test design and data-driven testing approaches",
      "Gained experience in reporting and version control using GitHub",
    ],
  },
  {
    title: "INTAJ Mobile Application - BrowserStack Automated Testing",
    description:
      "Automated mobile testing of INTAJ, an event-services marketplace connecting clients with photographers, videographers, event planners, and other vendors.",
    videoUrl: intajVideoAsset.url,
    videoType: "video/mp4",
    workedOn: [
      "Executed automated mobile tests across real devices and operating systems using BrowserStack",
      "Validated vendor-side workflows for presenting and managing event-related services",
      "Tested client journeys for discovering and hiring suitable event vendors",
      "Verified invitation card creation and sharing with contacts and groups",
      "Validated invitation delivery through email, WhatsApp, and standard text messages",
    ],
    learnings: [
      "Strengthened cross-device mobile application testing and compatibility analysis",
      "Improved end-to-end validation of multi-role vendor and client workflows",
      "Gained practical experience testing third-party communication and sharing channels",
    ],
  },
  {
    title: "Mabl Trainer – AI-Assisted Test Automation",
    description:
      "This video showcases hands-on experience using Mabl Trainer, an AI-powered test automation tool, to perform automated testing of a newly developed mobile application in a real-world workplace environment.",
    videoUrl: mablVideoAsset.url,
    videoType: "video/mp4",
    workedOn: [
      "Created and executed automated test flows using Mabl Trainer",
      "Validated application functionality across mobile app workflows",
      "Identified unexpected behaviors and supported defect identification",
      "Performed retesting and regression testing to confirm fixes",
      "Applied practical QA practices in a real-world workplace environment",
    ],
    learnings: [
      "Gained practical experience in AI-assisted test automation",
      "Improved testing efficiency, consistency, and coverage through modern automation workflows",
      "Strengthened skills in test scenario validation, defect identification, and regression testing",
    ],
  },
];

const commercialProjects = [
  {
    title: "Prime",
    domain: "Fintech · Trading & Payments",
    summary: "Commercialized stock-exchange style trading and payment product. Managed QA from the beginning through ongoing releases, with focus on financial accuracy and auditability.",
    tools: ["Postman", "Playwright", "JMeter", "SQL", "Jira", "TestRail"],
    highlights: [
      "Validated buy/sell order matching, partial fills and limit orders",
      "Verified wallet and holdings balances after buy, sell, fee and refund operations",
      "Tested concurrency, idempotent payment callbacks and KYC flows",
    ],
  },
  {
    title: "Star Card",
    domain: "Fintech · Share Conversion & Interest",
    summary: "Commercialized product converting shares into card-based value and paying interest. Owned QA from the first release with strategy, release testing and production support.",
    tools: ["Postman", "SQL", "Playwright", "GitHub Actions", "Jira"],
    highlights: [
      "Verified interest calculations and payouts against expected-value sheets",
      "Tested scheduled jobs at month-end and cycle boundaries",
      "Covered card issuance, activation, statements and reconciliation",
    ],
  },
  {
    title: "POS Marketplace",
    domain: "E-commerce · Multi-vendor",
    summary: "Daraz-style multi-vendor marketplace. Full QA contribution across requirement review, test design, execution of every module, release regression and defect closure.",
    tools: ["Selenium", "Playwright", "Postman", "JMeter", "Jira"],
    highlights: [
      "Validated checkout totals with vouchers, flash sales and delivery fees",
      "Tested payment failure/retry, order lifecycle, returns and refunds",
      "Used decision tables and risk-based regression with a reusable smoke pack",
    ],
  },
  {
    title: "HVibez",
    domain: "Travel & Hospitality · 100+ Features",
    summary: "Hotel booking and travel guide platform with 100+ features, requiring structured module-wise coverage and strong regression prioritisation.",
    tools: ["Selenium", "Playwright", "BrowserStack", "Postman", "JMeter", "Jira"],
    highlights: [
      "Tested search, availability calendar, booking, cancellation and refund policies",
      "Covered multi-language, multi-currency and partner/admin panels",
      "Used test data matrices for dates, guests and pricing policies",
    ],
  },
  {
    title: "Avendy",
    domain: "Retail · Fashion E-commerce",
    summary: "Online clothing store tested as the individual QA owner from development stage through release readiness.",
    tools: ["Playwright", "Selenium", "Postman", "BrowserStack", "Jira"],
    highlights: [
      "Prepared the test strategy and executed all test cycles independently",
      "Validated size/colour variants, sale pricing, coupons and exchanges",
      "Verified responsive behaviour on phone, tablet and desktop",
    ],
  },
  {
    title: "PMX Product Demo",
    domain: "E-commerce · Client Demo Platform",
    summary: "Marketplace application built for client and customer demonstrations, where stability of demo flows was critical.",
    tools: ["Selenium", "Postman", "JMeter", "BrowserStack", "Jira"],
    highlights: [
      "Ran a demo smoke checklist before every presentation",
      "Tested vendor onboarding, search edge cases and sandbox payments",
      "Reused POS test assets to speed up coverage",
    ],
  },
];

export const ProfessionalProjects = () => (
  <section id="professional-projects" className="py-24 bg-muted/30">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16 animate-fade-up">
        <p className="inline-block px-6 py-2 bg-primary/10 backdrop-blur-sm rounded-full text-sm font-semibold mb-4 text-primary border border-primary/20">
          Real-World QA Experience
        </p>
        <h2 className="text-4xl md:text-6xl font-bold mb-4">
          Professional <span className="gradient-text">Projects</span>
        </h2>
        <div className="w-24 h-1.5 gradient-primary mx-auto rounded-full" />
        <p className="text-muted-foreground mt-6 text-lg max-w-3xl mx-auto">
          Performance testing and test automation projects completed for production software products.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {professionalProjects.map((project) => (
          <Card key={project.title} className="p-6 border-2 hover:shadow-xl transition-all group flex flex-col">
            <div className="space-y-6 flex-1 flex flex-col">
              <div className="relative rounded-lg overflow-hidden shadow-lg bg-muted aspect-video mb-4">
                <video controls preload="metadata" className="w-full h-full object-cover" poster={project.thumbnail}>
                  <source src={project.videoUrl} type={project.videoType} />
                  Your browser does not support the video tag.
                </video>
              </div>

              <div className="space-y-4 flex-1 flex flex-col">
                <div>
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center mb-3 group-hover:animate-pulse-glow">
                    <Play className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground text-sm">{project.description}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">What I Worked On</h4>
                  <ul className="space-y-1 text-muted-foreground text-sm">
                    {project.workedOn.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Key Learnings</h4>
                  <ul className="space-y-1 text-muted-foreground text-sm">
                    {project.learnings.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {(project.reportUrl || project.github) && (
                  <div className="flex gap-2 mt-auto pt-4">
                    {project.reportUrl && (
                      <Button size="sm" variant="outline" className="gap-2 flex-1" asChild>
                        <a href={project.reportUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                          View Report
                        </a>
                      </Button>
                    )}
                    {project.github && (
                      <Button size="sm" variant="outline" aria-label={`View ${project.title} on GitHub`} asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="max-w-6xl mx-auto mt-20">
        <div className="text-center mb-10">
          <h3 className="text-2xl md:text-3xl font-bold mb-3">
            Commercializer <span className="gradient-text">QA Projects</span>
          </h3>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Additional fintech, e-commerce and travel products tested end to end at Commercializer (Pvt) Ltd.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {commercialProjects.map((project) => (
            <Card key={project.title} className="p-6 border-2 hover:shadow-xl transition-all flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent mb-2">{project.domain}</p>
              <h4 className="text-xl font-bold mb-2">{project.title}</h4>
              <p className="text-muted-foreground text-sm mb-4">{project.summary}</p>
              <ul className="space-y-1 text-muted-foreground text-sm mb-4">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-auto pt-2">
                {project.tools.map((tool) => (
                  <span key={tool} className="px-2.5 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                    {tool}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  </section>
);