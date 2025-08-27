const background = [
    {
        eduCards: [
            {
                id: 0,
                title: 'United International University',
                degree: 'Bachelor\'s in Computer Science',
                detail: "Pursuing Advanced Knowledge constantky",
                year: '2021-Present',
            },
        ],
    },
    {
expCards: [
  {
    id: 1,
    title: "Freelance",
    role: "Software Engineer",
    url: "https://github.com/Shahriarrrrr",
    desc: "Engineered and implemented RESTful APIs handling high-volume traffic, integrated third-party APIs (OpenAI, Gemini, AccuWeather, etc.), and built scalable backend systems serving 15k+ users. Leveraged Redis for caching and Celery for asynchronous task management.",
    year: "Apr 2025 - Present",
    location: "Remote, International Clients",
  },
  {
    id: 2,
    title: "Fiverr",
    role: "Junior Software Engineer",
    url: "https://www.fiverr.com/",
    desc: "Delivered backend solutions for diverse clients, including secure payment gateway integrations, optimized SQL queries, and admin portals. Connected frontend logic with backend APIs and ensured smooth system architecture for scalable deployments.",
    year: "Feb 2022 - Apr 2025",
    location: "Remote",
  }
]

    },
]

export default function handler(req, res) {
    res.status(200).json(background)
}
