import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import './App.css'
import { Main_loader } from './components/Main_loader/Main_loader'
import { BlogPage } from './pages/Learn/institution/Blogs/BlogPage'
import { Course_video } from './pages/Learn/course/course_video/Course_video'
import Institution_LiveStream from './pages/Learn/institution/institution_LiveStream/institution_LiveStream'
import HomeLayout from './Layout/HomeLayout'

// import for filter pages
import FilterLayout from './Layout/FilterLayout'
import { FocusModeLayout } from './Layout/FocusModeLayout'

const Overview_competition = lazy(() => import('./pages/Overview_Filter/overview_competition/Overview_competition'))
const Overview_practice = lazy(() => import('./pages/Overview_Filter/overview_practice/Overview_practice'))
const Overview_course = lazy(() => import('./pages/Overview_Filter/Overview_course/Overview_course'))
const Overview_job = lazy(() => import('./pages/Overview_Filter/overview_job/Overview_job'))
// Lazy loading components
const HomePage = lazy(() => import('./pages/Home_page/HomePage'))
const Institution = lazy(() => import('./pages/Learn/institution/Institution'))
const GovtJob = lazy(() => import("./pages/job/govt_job/GovtJob"))
const CourseHome = lazy(() => import("./pages/Learn/course/CourseHome"))
const Login = lazy(() => import('./pages/auth/Login/Login'))
const Signup = lazy(() => import('./pages/auth/Signup/Signup'))
const Verification = lazy(() => import('./pages/auth/verification/verification'))
const Forget_passoword = lazy(() => import('./pages/auth/Forget_password/Forget_passoword'))
const Practice = lazy(() => import('./pages/Learn/Practice/Practice'))
const Coding_Challangess = lazy(() => import('./pages/Learn/Practice/100Coding_Challangess/Coding_Challangess'))
const Code_Conquest = lazy(() => import('./pages/Learn/Practice/code_Conquest/Code_Conquest'))
const Privatejob = lazy(() => import('./pages/job/Private_job/Privatejob'))
const Institute_preview = lazy(() => import('./pages/Learn/institution/InstitutePreview/Institute_preview'))
// const UserDashboard = lazy(() => import('./pages/dashboard/user_dashbard/UserDashboard'))

// import for code editor layoutr

import { Code_editor_Layout } from './Layout/Code_editor_Layout'
import { EditorContainer } from './features/code_editor/Code_editors/EditorContainer/EditorContainer'
import { OverViewLayout } from './Layout/OverViewLayout'
import Hiring_platform from './pages/company_promotion/Hiring_Paltform/Hiring_platform'
import OnlinePortiring from './pages/company_promotion/Online-Portiring/Online-Portring'
import Job_preview from './pages/job/Private_job/Job_preview/Job_preview'
import Interview_platform from './pages/company_promotion/CodingInterview/Interview_platform'
// import Privacy_policy from './pages/Company_About/Privacy_policy'
import { IQ_Program } from './pages/company_promotion/IQ_Program/IQ_Program'
import Terms_Conditions from './pages/company_promotion/Company_About/Terms_Conditions'
import Privacy_policy from './pages/company_promotion/Company_About/Privacy_policy'
import About_Us from './pages/company_promotion/Company_About/About_Us'
import Community from './pages/Community/Community'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'
import Online_quizing_fest from './pages/company_promotion/Online_quizing_fest/Online_quizing_fest'
import { Contact_us } from './pages/company_promotion/Contact_us/Contact_us'
import { MentorHome } from './pages/Mentor/MentorHome/MentorHome'
import MentorshipApplicationForm from './pages/Mentor/MentorForm/MentorshipApplicationForm'
import { TechnologyPlatform } from './pages/company_promotion/TechnologyPlatform/TechnologyPlatform'
import { UnderDevelopmentPage } from './pages/UnderDevelopmentPage/UnderDevelopmentPage'
import Course_overview from './pages/Learn/course/Course_Overview/Course_overview'
import ScrollToTop from './utils/ScrollToTop'
import Competiton_overview from './pages/competition/Competition_overview/Competiton_overview'
import { Competiton_home } from './pages/competition/Competiton_home'
import UserDashboard from './pages/dashboard/user_dashbard/UserDashboard'
import { AuthLayout } from './Layout/AuthLayout'
import Quizz from './features/Quizz/Quizz'
// import Course_overview from './pages/Learn/course/Course_Overview/Course_overview'
// import Quizz from './pages/Competition_assets/Quizz/Quizz'



function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Main_loader />}>
        <ScrollToTop/>
        <Routes>

          <Route path='/auth' element={<AuthLayout />}>
            <Route path="login" element={<Login />} />
            <Route path="sign-up" element={<Signup />} />
            <Route path="email-verification/:token" element={<Verification />} />
            <Route path="forgot-password/:status" element={<Forget_passoword />} />
          </Route>
          <Route element={<HomeLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/practice" element={<Practice />} />
            <Route path='/course' element={<CourseHome />} />
            <Route path='/institution' element={<Institution />} />
            <Route path='/govt-job' element={<GovtJob />} />
            <Route path='/practice' element={<Practice />} />
            <Route path='/competition' element={<Competiton_home />} />
            <Route path='/private-job' element={<Privatejob />} />
            <Route path='/Hiring-platform' element={<Hiring_platform />} />
            <Route path='/online-proctoring' element={<OnlinePortiring />} />
            <Route path='/coding-interview' element={<Interview_platform/>} />
            <Route path='/online-quizzing-festival/:eventtitle/:id' element={<Online_quizing_fest/>} />
            <Route path='/terms-conditions' element={<Terms_Conditions />} />
            <Route path='/privacy-policy' element={<Privacy_policy />} />
            <Route path='/technology-platform' element={<TechnologyPlatform />} />
            <Route path='/about-us' element={<About_Us/>} />
            <Route path='/contact-us' element={<Contact_us/>} />
            <Route path='/IQ_Program' element={<IQ_Program />} />
            <Route path='/community-home' element={<Community />} />
            <Route path='/under-development/:title' element={<UnderDevelopmentPage />} />
            <Route path='*' element={<NotFoundPage />} />
            {/* mentor routes */}
            <Route path='/mentor' element={<MentorHome />} />
          </Route>

          {/* layout for overview */}
          <Route element={<OverViewLayout />} >
            <Route path='/profile/*' element={<UserDashboard />} />
            <Route path='/practice/code-conquest' element={<Code_Conquest />} />
            <Route path='/practice/100-days-of-code' element={<Coding_Challangess />} />
            <Route path='/jobpreview/:id' element={<Job_preview/>} />
            <Route path="/course/:title/:id" element={<Course_overview />} />
            <Route path="/institute/overview/:id" element={<Institute_preview />} />
            <Route path="/blog-pages" element={<BlogPage />} />
            <Route path='/join-mentor' element={<MentorshipApplicationForm  />} />
            <Route path='/competition/:title/:id' element={<Competiton_overview />} />
          </Route>

          {/* layout for filter pages */}
          <Route path='/explore' element={<FilterLayout />} >
            <Route path="courses" element={<Overview_course />} />
            <Route path="jobs/:type" element={<Overview_job />} />
            <Route path="competition" element={<Overview_competition />} />
            <Route path="practice" element={<Overview_practice />} />
          </Route>

          {/* layout for without login button bottom nav and footer */}
          <Route path="/learn" element={<FocusModeLayout />} >
            <Route path='coursevideo' element={<Course_video />} />
            <Route path='liveStream' element={<Institution_LiveStream />} />
            <Route path='quizz/:id/:parentid/:typo' element={<Quizz />} />
          </Route>

          <Route path='/code_editor' element={<Code_editor_Layout />} >
            <Route path=':type/:title/:id' element={<EditorContainer />} />
          </Route>

        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App