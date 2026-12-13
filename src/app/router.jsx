import { createHashRouter } from 'react-router'
import AppShell from '../features/shell/components/AppShell'
import AboutPage from '../features/about/AboutPage'
import ResumePage from '../features/resume/ResumePage'
import ProjectsPage from '../features/projects/ProjectsPage'
import ContactPage from '../features/contact/ContactPage'
import NotFoundPage from '../features/not-found/NotFoundPage'

export const router = createHashRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <AboutPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'resume', element: <ResumePage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'portfolio', element: <ProjectsPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
