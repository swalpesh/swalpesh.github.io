// "used" links a skill to the work it appears in.
const ENG = { label: 'Cloud/DevOps Engineer, IPQS', to: '/experience#engineer' };
const INT = { label: 'DevOps Engineer Intern, IPQS', to: '/experience#intern' };
const TASK = { label: 'Full-Stack Task Manager', to: '/projects/task-manager' };
const OBS = { label: 'Observability Platform', to: '/projects/observability-platform' };

const s = (name, ...used) => ({ name, used: used.map(([place, how]) => ({ ...place, how })) });

export const skillGroups = [
  {
    name: 'Languages',
    skills: [
      s('JavaScript', [ENG, 'Node.js APIs and React dashboards'], [INT, 'CRM front end and back end'], [TASK, 'React front end and REST API'], [OBS, 'Node.js service with custom metrics']),
      s('TypeScript', [ENG, 'Dashboards for live energy data']),
      s('Python'),
      s('SQL', [ENG, 'Optimized slow MySQL queries']),
      s('Bash', [INT, 'Server maintenance, log cleanup and environment checks']),
      s('C++'), s('HTML'), s('CSS'),
    ],
  },
  {
    name: 'Development',
    skills: [
      s('React.js', [ENG, 'Dashboards for live data from 40+ sites'], [INT, 'CRM and lead management app'], [TASK, 'Front end']),
      s('Node.js', [ENG, 'Backend services for the IoT platform'], [INT, 'CRM backend'], [TASK, 'REST API'], [OBS, 'Service exposing custom metrics']),
      s('Express.js', [ENG, 'APIs for the IoT platform'], [INT, 'CRM APIs'], [TASK, 'REST API']),
      s('Material UI', [INT, 'CRM interface']),
      s('REST APIs', [ENG, 'APIs behind the dashboards'], [INT, 'CRM APIs, tested end to end'], [TASK, 'Task management API']),
      s('MQTT', [ENG, 'Live data pipeline with acknowledged readings']),
      s('JWT', [INT, 'Authentication for the CRM']),
      s('Role-based access control', [INT, 'Leads visible only to their owners']),
      s('MySQL', [ENG, 'Query tuning that helped cut response times by about 25%']),
      s('PM2', [ENG, 'Separate workers for scheduled jobs']),
    ],
  },
  {
    name: 'Cloud (AWS)',
    skills: [
      s('EC2', [ENG, 'Provisioned with Terraform'], [INT, 'Ubuntu servers running the CRM']),
      s('EKS', [ENG, 'Pods and deployments for backend services'], [TASK, 'Dev, Test and Prod environments']),
      s('ECS', [OBS, 'Runs the monitoring stack']),
      s('ECR', [TASK, 'Stores the images the pipeline builds']),
      s('S3', [OBS, 'Long-term metrics from Thanos']),
      s('IAM', [INT, 'Users and permissions for the team']),
      s('VPC', [ENG, 'Networks and subnets as Terraform modules'], [TASK, 'Network for the EKS cluster']),
      s('Load balancers', [ENG, 'Provisioned with Terraform']),
      s('CloudWatch'),
    ],
  },
  {
    name: 'DevOps and CI/CD',
    skills: [
      s('Docker', [ENG, 'About 4 backend services deployed weekly'], [INT, 'Images for the CRM services'], [TASK, 'Front-end and back-end images'], [OBS, 'Full stack in Docker Compose']),
      s('Kubernetes', [ENG, 'Pods and deployments on EKS'], [TASK, 'Three environments on EKS']),
      s('Terraform', [ENG, 'Modules for AWS infrastructure'], [TASK, 'VPC and EKS cluster'], [OBS, 'Deployment to ECS']),
      s('Ansible', [ENG, 'Automated server setup']),
      s('Jenkins', [ENG, 'Pipelines that tested and deployed services to EKS']),
      s('GitHub Actions', [INT, 'CI/CD for the CRM'], [TASK, 'Test, build, push and deploy'], [OBS, 'CI on GitHub']),
    ],
  },
  {
    name: 'Monitoring and tools',
    skills: [
      s('Prometheus', [ENG, 'Pod health, device uptime and API performance'], [OBS, 'Custom service metrics']),
      s('Grafana', [ENG, 'Platform dashboards'], [OBS, 'Metrics and logs in one place']),
      s('Alertmanager', [OBS, 'Rules that send alerts to Slack']),
      s('Loki', [OBS, 'Service logs']),
      s('Linux (Ubuntu)', [INT, 'Administered the EC2 servers']),
      s('Git', [ENG, 'Jenkins pipelines run from GitHub'], [INT, 'Code and branching in GitHub'], [TASK, 'Feature/dev/release flow']),
      s('Postman', [INT, 'End-to-end API tests before each release']),
      s('Jira'),
    ],
  },
];
