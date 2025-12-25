export interface Social {
  name: string
  url: string
  icon: string
}

export interface Skill {
  category: string
  items: string[]
}

export interface Experience {
  id: number
  role: string
  company: string
  startDate: string
  endDate: string
  description: string
}

export interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  link: string
  github: string
}
