
export type Q = {
  id: string
  q: string
  options: { id: string; text: string; scores: Record<string,number> }[]
}

export const questions: Q[] = [
  {
    id: 'q1',
    q: 'Which activity do you enjoy most?',
    options: [
      { id: 'a', text: 'Building apps or websites', scores: { 'frontend': 3, 'backend': 1, 'data': 1, 'pm': 0 } },
      { id: 'b', text: 'Solving data problems & models', scores: { 'data': 4, 'ml': 3, 'backend':1 } },
      { id: 'c', text: 'Designing product experience', scores: { 'ux': 4, 'pm': 2, 'frontend':1 } },
      { id: 'd', text: 'Leading projects and people', scores: { 'pm': 4, 'product':3 } },
    ]
  },
  {
    id: 'q2',
    q: 'Which tool sounds exciting to learn?',
    options: [
      { id: 'a', text: 'React / Next.js', scores: { 'frontend': 4 } },
      { id: 'b', text: 'Python & ML libraries', scores: { 'ml': 4, 'data': 3 } },
      { id: 'c', text: 'Figma / Design systems', scores: { 'ux': 4 } },
      { id: 'd', text: 'Cloud infra / APIs', scores: { 'backend': 4 } },
    ]
  },
  {
    id: 'q3',
    q: 'What kind of role do you prefer?',
    options: [
      { id: 'a', text: 'Hands-on coding', scores: { 'frontend': 3, 'backend':3, 'ml':2 } },
      { id: 'b', text: 'Research & modeling', scores: { 'ml': 4, 'data':3 } },
      { id: 'c', text: 'Creative design', scores: { 'ux': 4 } },
      { id: 'd', text: 'Strategy & planning', scores: { 'pm': 4 } },
    ]
  }
]
