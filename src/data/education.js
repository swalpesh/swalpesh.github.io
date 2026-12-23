export const degrees = [
  {
    title: 'M.S. in Computer Science',
    school: 'Cleveland State University',
    place: 'Cleveland, OH',
    dates: 'Jan 2025 to Dec 2026',
    note: 'Completed after three years of building and running production systems at IPQS.',
  },
  {
    title: 'B.E. in Computer Engineering',
    school: 'Savitribai Phule Pune University',
    place: 'Pune, India',
    dates: 'May 2019 to June 2023',
    note: 'Worked as a DevOps intern at IPQS from Nov 2021, during the final part of the degree.',
  },
];

export const certification = {
  title: 'AWS Certified Solutions Architect, Associate',
  date: 'Mar 2026',
  text: 'Covers the design of secure, resilient, high-performing and cost-optimized systems on AWS.',
};

// Dates are decimal years: month / 12, so May 2019 starts at 2019 + 4/12.
export const timeline = {
  from: 2019,
  to: 2027,
  bars: [
    { label: 'B.E. in Computer Engineering', dates: 'May 2019 to June 2023', start: 2019 + 4 / 12, end: 2023.5, kind: 'study' },
    { label: 'DevOps Engineer Intern', dates: 'Nov 2021 to Apr 2023', start: 2021 + 10 / 12, end: 2023 + 4 / 12, kind: 'work' },
    { label: 'Cloud/DevOps Engineer', dates: 'May 2023 to Dec 2024', start: 2023 + 4 / 12, end: 2025, kind: 'work' },
    { label: 'M.S. in Computer Science', dates: 'Jan 2025 to Dec 2026', start: 2025, end: 2027, kind: 'study' },
  ],
};
