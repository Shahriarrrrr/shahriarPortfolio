const review = [
  {
    id: 0,
    clientName: 'Alex Johnson',
    clientLocation: 'Canada',
    clientSource: 'Upwork',
    clientReview: 'Outstanding service and professionalism. Delivered exactly what I asked for and even suggested improvements I hadn’t thought of. Would absolutely work with them again.'
  },
  {
    id: 1,
    clientName: 'Maria Lopez',
    clientLocation: 'Spain',
    clientSource: 'Freelancer',
    clientReview: 'Very smooth communication and excellent quality of work. The project was completed ahead of schedule. Highly recommended!'
  },
  {
    id: 2,
    clientName: 'Liam Chen',
    clientLocation: 'Singapore',
    clientSource: 'PeoplePerHour',
    clientReview: 'This was my first time working with them and I’m thoroughly impressed. Great understanding of requirements, timely delivery, and clean code.'
  },
  {
    id: 3,
    clientName: 'Isabelle Dupont',
    clientLocation: 'France',
    clientSource: 'Direct Client',
    clientReview: 'Their attention to detail and creative problem solving were exceptional. They kept me informed at every step. Will definitely hire again.'
  },
  {
    id: 4,
    clientName: 'David Kim',
    clientLocation: 'South Korea',
    clientSource: 'Freelancer',
    clientReview: 'Reliable, fast, and knowledgeable. They exceeded my expectations with the final result. Great to work with.'
  },
]

export default function handler(req, res) {
  res.status(200).json(review)
}
