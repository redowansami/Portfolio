export type Education = {
  degree: string
  school: string
  period: string
  result: string
}

export const degree: Education = {
  degree: 'B.Sc. in Software Engineering',
  school: 'Institute of Information Technology, University of Dhaka',
  period: '2022 – 2026',
  result: 'CGPA 3.88',
}

export const schooling: Education[] = [
  { degree: 'HSC', school: 'Dhaka College', period: '2021', result: 'GPA 5.00' },
  { degree: 'SSC', school: 'Birshreshtha Noor Mohammad Public College', period: '2019', result: 'GPA 5.00' },
]
