export interface PortfolioArticle {
  id: string;
  title: string;
  url: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  displayDate: string;
  platform: string;
  summary: string;
  featuredIn?: { title: string; url: string };
}

export const articles: PortfolioArticle[] = [
  {
    id: "article-responsible-autonomy-in-kiro",
    title: "Responsible Autonomy in Kiro: Separating Agent Memory from Deployment Authority",
    url: "https://builder.aws.com/content/3NW7dqERDapPd6wEiEVIxCzAcwR/responsible-autonomy-in-kiro-separating-agent-memory-from-deployment-authority",
    date: "2026-12-22",
    displayDate: "December 2026",
    platform: "AWS Builder Center",
    summary:
      "Follow a Lambda fix across Kiro IDE, CLI, and Web while managing persistent agent memory, sensitive information, and human approval for deployments.",
  },
  {
    id: "article-api-returned-200-ok",
    title: "Your API Returned 200 OK. Did It Actually Work?",
    url: "https://builder.aws.com/content/3Nbc6IjTGHIYSAHNQZvZDlXiawo/your-api-returned-ok-did-it-actually-work",
    date: "2026-12-17",
    displayDate: "December 2026",
    platform: "AWS Builder Center",
    summary:
      "Use CloudWatch, X-Ray, and Python examples to uncover Lambda failures that can hide behind successful HTTP responses.",
  },
  {
    id: "article-aws-iam-least-privilege",
    title: "It’s Just an IAM User, Right? A Lesson in AWS Least Privilege",
    url: "https://builder.aws.com/content/3NI73YVAdy4ntHV3PP9tcz9yGJF/its-just-an-iam-user-right-a-lesson-in-aws-least-privilege",
    date: "2026-12-10",
    displayDate: "December 2026",
    platform: "AWS Builder Center",
    summary:
      "Lessons from setting up a restricted AWS administrator and troubleshooting IAM policies, MFA enrollment, and permissions boundaries.",
  },
  {
    id: "article-build-beyond-aws-student-community-day",
    title: "Build Beyond: How Two Student Chapters Powered Mindanao's Largest AWS Student Community Day",
    url: "https://builder.aws.com/content/3N6LZVFLPmAsp5QJEvgxcQVdZCV/build-beyond-how-two-student-chapters-powered-mindanaos-largest-aws-student-community-day",
    date: "2026-12-07",
    displayDate: "December 2026",
    platform: "AWS Builder Center",
    summary:
      "How AWS Student Builder Groups at Ateneo de Davao and UP Mindanao teamed up with 17 partner communities to host 400+ builders from six provinces for talks, workshops, and a CTF.",
  },
  {
    id: "article-surviving-traffic-scalable-web-requests",
    title: "Surviving Traffic: Building Scalable Web Requests",
    url: "https://builder.aws.com/content/3Mx986wQNLOeqqdX1B8oGzcOEBx/surviving-traffic-building-scalable-web-requests",
    date: "2026-12-03",
    displayDate: "December 2026",
    platform: "AWS Builder Center",
    summary:
      "What a 12,000-user load test broke in a serverless app, and three questions to ask about every request: can it skip the highway, exit sooner, or what is it waiting on.",
  },
  {
    id: "article-stop-double-bookings-with-dynamodb",
    title: "Who Gets It First? Stop Double Bookings with DynamoDB",
    url: "https://builder.aws.com/content/3MNYsPl9sJSyPjAO42NHpPk78gZ/who-gets-it-first-stop-double-bookings-with-dynamo-db",
    date: "2026-12-01",
    displayDate: "December 2026",
    platform: "AWS Builder Center",
    summary:
      "How a version number and one DynamoDB transaction stop two people from booking the same slot, explained in plain steps, plus how to prove it with parallel tests.",
  },
  {
    id: "article-teaching-kiro-multi-agent-workshop",
    title: "Teaching Kiro to Newcomers: What a Multi-Agent Workshop Taught Me",
    url: "https://builder.aws.com/content/3MN9f8WDIhzjPe31BuDWjMES51h/teaching-kiro-to-newcomers-what-a-multi-agent-workshop-taught-me",
    date: "2026-11-20",
    displayDate: "November 2026",
    platform: "AWS Builder Center",
    summary:
      "Lessons from a hands-on workshop where beginners used Kiro's specs, steering, hooks, and agents to build disaster-preparedness apps, deploy them on AWS, and pitch them.",
    featuredIn: {
      title: "The Student Builder Edit #02",
      url: "https://builder.aws.com/content/3NCyjOVfmbzHAGoZ0www4mPyCsy/the-student-builder-edit-02-faster-lambdas-responsible-ai-and-your-path-into-ai-engineering",
    },
  },
  {
    id: "article-cheaply-build-poc-on-aws",
    title: "How to Cheaply Build a Proof of Concept on AWS",
    url: "https://builder.aws.com/content/3HJp5I8ha6YkCQaVNYuXVdOpOQu/how-to-cheaply-build-a-proof-of-concept-on-aws",
    date: "2026-08-26",
    displayDate: "August 2026",
    platform: "AWS Builder Center",
    summary:
      "Keep AWS prototype costs near zero: scale-to-zero compute, right-sized databases, and skipping idle-cost traps like NAT gateways and RDS Proxy.",
  },
];
