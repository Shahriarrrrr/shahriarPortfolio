const expertise = [
  {
    id: 0,
    title: 'Django Backend Development',
    desc: 'Experienced in building robust and scalable backend systems with Django and Django REST Framework. Skilled at designing modular apps, authentication flows, and API-driven architectures.',
  },
  {
    id: 1,
    title: 'RESTful API Design & Integration',
    desc: 'Proficient in developing clean and secure REST APIs with proper versioning, pagination, and error handling. Experienced in integrating with third-party APIs while ensuring performance and reliability.',
  },
  {
    id: 2,
    title: 'Optimized SQL & RDBMS',
    desc: 'Strong expertise in relational databases including PostgreSQL and SQLite. Skilled at writing optimized SQL queries, indexing, normalization, and handling migrations for data consistency.',
  },
  {
    id: 3,
    title: 'Caching & Performance Tuning',
    desc: 'Hands-on experience with Redis and in-memory caching strategies to reduce database load and improve response times. Skilled at optimizing queries, background tasks, and request handling.',
  },
  {
    id: 4,
    title: 'Python Development',
    desc: 'Proficient in Python for backend services, scripting, automation, and data processing. Experienced in structuring clean, maintainable code with a focus on performance and scalability.',
  },
  {
    id: 5,
    title: 'Web Scraping & Data Extraction',
    desc: 'Skilled in extracting structured and unstructured data using Python libraries such as BeautifulSoup, Scrapy, and Selenium. Experienced in building automated pipelines for data collection and processing.',
  },
  {
    id: 6,
    title: 'Docker & Containerization',
    desc: 'Experienced in containerizing applications with Docker for consistent development and deployment environments. Skilled in creating Dockerfiles, docker-compose setups, and optimizing containers for production.',
  },
  {
    id: 7,
    title: 'React Development',
    desc: 'Hands-on experience in building modern web applications with React.js. Skilled in creating reusable components, state management, and integrating REST APIs for dynamic UIs.',
  },
  {
    id: 8,
    title: 'Tailwind CSS & UI Design',
    desc: 'Proficient in building responsive and visually appealing UIs with Tailwind CSS. Experienced in rapid prototyping, custom design systems, and ensuring accessibility and consistency across devices.',
  },
]


export default function handler(req, res) {
  res.status(200).json(expertise)
}
