import { todo, type Education } from '../types/content'

export const education: Education = {
  institution: 'Worcester Polytechnic Institute',
  shortName: 'WPI',
  field: 'Computer Science',
  minor: 'Financial Technology',
  dates: todo('Expected graduation year'),
  // PLACEHOLDER: add the logo to `public/` and set e.g. `logo: '/wpi-logo.svg'`.
}
