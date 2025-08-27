// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
const recommendationCard = [
  {
    id: 0,
    name: 'John Carter',
    image: "https://randomuser.me/api/portraits/men/66.jpg",
    designation: 'Frontend Developer | React & Next.js',
    view: "Working with John was a fantastic experience. His React.js expertise and eye for detail helped us improve our frontend performance and user experience. Highly reliable and always ready to help the team.",
    linkednURL: "https://www.linkedin.com/in/johncarter123/"
  },
  {
    id: 1,
    name: 'Emily Watson',
    image: "https://randomuser.me/api/portraits/men/64.jpg",
    designation: 'Data Analyst | Python | Machine Learning',
    view: "Emily brought great insight to our data pipeline projects. Her analytical thinking and clean code made complex data transformations seem effortless. A valuable asset to any tech team!",
    linkednURL: "https://www.linkedin.com/in/emilywatson/"
  },
  {
    id: 2,
    name: 'Michael Lee',
    image: "https://randomuser.me/api/portraits/men/60.jpg",
    designation: 'Full Stack Developer | MERN | TypeScript',
    view: "Michael's technical proficiency in the MERN stack is top-notch. He always delivers on time and communicates effectively. His positive attitude and team spirit are what make him truly stand out.",
    linkednURL: "https://www.linkedin.com/in/michaellee-dev/"
  },
  {
    id: 3,
    name: 'Sophia Green',
    image: "https://randomuser.me/api/portraits/men/61.jpg",
    designation: 'UI/UX Designer | Webflow | Figma Expert',
    view: "Sophia has a brilliant design sense and user-first mindset. Her mockups were a game-changer for our product's success. Anyone would be lucky to have her on their team.",
    linkednURL: "https://www.linkedin.com/in/sophiagreenux/"
  },
]

export default function handler(req, res) {
  res.status(200).json(recommendationCard)
}
