export const roles = [
  {
    id: 'engineer',
    title: 'Cloud/DevOps Engineer',
    company: 'IPQS Private Limited',
    place: 'Pune, India',
    dates: 'May 2023 to Dec 2024',
    product: 'IoT energy monitoring and alerting platform for 40+ industrial sites',
    groups: [
      {
        name: 'Building the platform',
        points: [
          'Built Node.js/Express APIs, React/TypeScript dashboards and an MQTT pipeline for live data from 40+ IoT devices at 40+ sites.',
          'Optimized slow MySQL queries and backend logic, cutting API response times by about 25%.',
        ],
      },
      {
        name: 'Cloud and delivery',
        points: [
          'Provisioned AWS (EC2, VPC, subnets, security groups, load balancers) with Terraform modules and automated setup with Ansible.',
          'Built Jenkins pipelines from GitHub that tested and deployed about 4 Dockerized backend services to Amazon EKS every week.',
          'Managed Kubernetes pods and deployments on EKS to spread backend load and keep the platform available for all sites.',
        ],
      },
      {
        name: 'Monitoring and reliability',
        points: [
          'Set up Prometheus and Grafana for pod health, device uptime and API performance, with Slack alerts to field and dev teams.',
          'Eliminated frequent MQTT connection drops by adding a server-side acknowledgment check for every incoming reading.',
          'Moved hourly cron jobs to separate PM2 workers that run only when due, which removed the slowdowns they caused.',
          'Built a 60-second health check that auto-restarts frozen devices, replacing about 2 manual restarts a month after power cuts.',
        ],
      },
      {
        name: 'Team',
        points: [
          'Worked in a team of 4 with field and dev engineers to plan weekly releases and resolve production issues together.',
        ],
      },
    ],
    stack: ['Node.js', 'React.js', 'TypeScript', 'MQTT', 'MySQL', 'AWS', 'Terraform', 'Ansible', 'Jenkins', 'Docker', 'Kubernetes', 'Prometheus', 'Grafana', 'PM2'],
  },
  {
    id: 'intern',
    title: 'DevOps Engineer Intern',
    company: 'IPQS Private Limited (formerly Kwality Power Limited)',
    place: 'Pune, India',
    dates: 'Nov 2021 to Apr 2023',
    product: 'CRM, lead management and quotation platform',
    groups: [
      {
        name: 'Building the CRM',
        points: [
          'Built the CRM (React, Material UI, Node.js, Express) for 10+ users, with JWT role-based access so leads went only to their owners.',
          'Worked with quotation and inventory teams to auto-generate quotes; about 99% were approved without changes.',
        ],
      },
      {
        name: 'Cloud and delivery',
        points: [
          'Set up GitHub Actions CI/CD to build Docker images and deploy the CRM services to AWS EC2 (Ubuntu) automatically.',
          'Administered the Ubuntu servers on EC2 and managed IAM users and permissions for the team.',
          'Wrote Bash scripts for server maintenance, log cleanup and environment checks, cutting repetitive manual work.',
          'Managed code and branching in GitHub and tested the APIs end to end in Postman before each release.',
        ],
      },
    ],
    stack: ['React.js', 'Material UI', 'Node.js', 'Express.js', 'JWT', 'GitHub Actions', 'Docker', 'AWS', 'Ubuntu', 'Bash', 'Postman'],
  },
];

// Production problems solved on the IoT platform.
export const fixes = [
  {
    problem: 'MQTT connections kept dropping',
    action: 'Added a server-side acknowledgment check for every incoming reading.',
    result: 'The frequent drops were eliminated',
  },
  {
    problem: 'Hourly jobs slowed the platform down',
    action: 'Moved the cron jobs to separate PM2 workers that run only when due.',
    result: 'The slowdowns were removed',
  },
  {
    problem: 'Devices froze after power cuts',
    action: 'Built a health check that runs every 60 seconds and restarts frozen devices.',
    result: 'Replaced about 2 manual restarts a month',
  },
  {
    problem: 'API responses were slow',
    action: 'Optimized the slow MySQL queries and the backend logic around them.',
    result: 'Response times fell by about 25%',
  },
];

// The system diagram on the home page. x/y are desktop positions, mx/my mobile.
export const iotSystem = {
  nodes: [
    { id: 'devices', label: 'IoT devices', sub: '40+ industrial sites', x: 4, y: 40, mx: 4, my: 4, title: '40+ IoT devices at 40+ sites', text: 'Energy readings arrive live from industrial sites. The platform collects them, shows them on dashboards and raises alerts.' },
    { id: 'health', label: 'Health check', sub: 'Every 60 seconds', x: 4, y: 220, mx: 178, my: 4, title: 'Frozen devices restart themselves', text: 'I built a 60-second health check that auto-restarts frozen devices. It replaced about 2 manual restarts a month after power cuts.' },
    { id: 'mqtt', label: 'MQTT pipeline', sub: 'Acknowledged readings', x: 240, y: 40, mx: 4, my: 108, title: 'No more dropped connections', text: 'MQTT connections used to drop frequently. I added a server-side acknowledgment check for every incoming reading, which eliminated the drops.' },
    { id: 'api', label: 'Node.js APIs', sub: 'Docker on Amazon EKS', x: 476, y: 130, mx: 4, my: 212, title: 'APIs on Kubernetes', text: 'I built the Node.js/Express APIs and the Jenkins pipelines that tested and deployed about 4 Dockerized services to EKS every week.' },
    { id: 'mysql', label: 'MySQL', sub: 'Tuned queries', x: 476, y: 252, mx: 178, my: 212, title: 'About 25% faster responses', text: 'I optimized slow MySQL queries and the backend logic around them, cutting API response times by about 25%.' },
    { id: 'dash', label: 'Dashboards', sub: 'React and TypeScript', x: 712, y: 40, mx: 4, my: 316, title: 'Live energy dashboards', text: 'I built the React/TypeScript dashboards that show live data from every site.' },
    { id: 'prom', label: 'Monitoring', sub: 'Prometheus, Grafana', x: 712, y: 220, mx: 178, my: 316, title: 'Watching the whole platform', text: 'I set up Prometheus and Grafana to track pod health, device uptime and API performance.' },
    { id: 'slack', label: 'Slack alerts', sub: 'Field and dev teams', x: 948, y: 220, mx: 178, my: 420, title: 'The right people hear first', text: 'Alerts go to Slack, where both the field team and the dev team see them.' },
  ],
  edges: [['devices', 'mqtt'], ['health', 'devices'], ['mqtt', 'api'], ['api', 'mysql'], ['api', 'dash'], ['api', 'prom'], ['prom', 'slack']],
  size: [1128, 322],
  mobileSize: [340, 488],
};
