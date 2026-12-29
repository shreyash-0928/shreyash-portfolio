import { Globe, Atom, PenTool, Wrench } from 'lucide-react'
// EDIT ME: service cards. `formValue` must match a contact-form dropdown option.
export const services = [
  { id: 'website', icon: Globe, title: 'Website Development', formValue: 'Website Development', bg: 'bg-blush',
    description: 'Modern, responsive websites designed to showcase your brand, communicate your value and help customers connect with your business.',
    includes: ['Business websites', 'Landing pages', 'Personal portfolios', 'Website redesign'] },
  { id: 'react', icon: Atom, title: 'React Development', formValue: 'React Application', bg: 'bg-lightcyan',
    description: 'Interactive and scalable web applications built with React.js and modern frontend technologies.',
    includes: ['React applications', 'Admin dashboards', 'Interactive interfaces', 'API integrations'] },
  { id: 'ui', icon: PenTool, title: 'UI Implementation', formValue: 'UI Implementation', bg: 'bg-alice',
    description: 'Turning design concepts into polished, responsive and functional web interfaces.',
    includes: ['Figma to React', 'Responsive layouts', 'UI improvements', 'Frontend development'] },
  { id: 'maintenance', icon: Wrench, title: 'Website Maintenance', formValue: 'Website Maintenance', bg: 'bg-powder',
    description: 'Keeping your website updated, functional and user-friendly.',
    includes: ['Bug fixing', 'Content updates', 'Responsive improvements', 'Performance improvements'] },
]
export const serviceOptions = ['Website Development', 'Landing Page', 'React Application', 'UI Implementation', 'Website Redesign', 'Website Maintenance', 'Other']
export const budgetOptions = ['Below ₹5,000', '₹5,000–₹10,000', '₹10,000–₹20,000', '₹20,000–₹50,000', '₹50,000+', 'Not Sure Yet']
export const timelineOptions = ['ASAP', 'Within 1–2 Weeks', 'Within 1 Month', 'Flexible']
