import profile     from '@/data/profile.json'
import skills      from '@/data/skills.json'
import projects    from '@/data/projects.json'
import experiences from '@/data/experiences.json'

export function usePortfolioData() {
  return { profile, skills, projects, experiences }
}
