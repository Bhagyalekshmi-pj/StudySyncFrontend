import { Routes, Route } from "react-router-dom"
import Landing from "./pages/Landing"
import Auth from "./pages/Auth"
import PageNotFound from "./pages/PageNotFound"
import UserDashboard1 from "./users/Pages/UserDashboard1"
import StudyGroups from "./users/Pages/StudyGroups"
import UserLayout from "./users/UserLayout"
import UserProfile from "./users/Pages/UserProfile"
import Adminlayout from "./Admin/Adminlayout"
import Admindashboard from "./Admin/Pages/Admindashboard"
import UserControl from "./Admin/Pages/UserControl"
import GroupControl from "./Admin/Pages/GroupControl"
import Reports from "./Admin/Pages/Reports"
import Courses from "./users/Pages/Courses"
import CourseControl from "./Admin/Pages/CourseControl"
import PaymentError from "./users/Pages/PaymentError"
import PaymentSuccess from "./users/Pages/PaymentSuccess"
import MyCourses from "./users/Pages/MyCourses"
import CourseContent from "./users/Pages/CourseContent"
import GroupContent from "./users/Pages/GroupContent"



function App() {

  return (
    <>
      <Routes>

        <Route path='/' element={<Landing />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth />} />

        <Route path="payment-success" element={<PaymentSuccess />} />
        <Route path="payment-error" element={<PaymentError />} />


        <Route path="/user" element={<UserLayout />}>
          <Route index element={<UserDashboard1 />} />
          <Route path='study-groups' element={<StudyGroups />} />
          <Route path='group/:id' element={<GroupContent />} />

          <Route path='courses' element={<Courses />} />
          <Route path='profile' element={<UserProfile />} />
          <Route path='my-courses' element={<MyCourses />} />
          <Route path='course-content/:courseId' element={<CourseContent />} />
        </Route>

        <Route path="/admin" element={<Adminlayout />}>
          <Route index element={<Admindashboard />} />
          <Route path='user-control' element={<UserControl />} />
          <Route path='group-control' element={<GroupControl />} />
          <Route path='course-control' element={<CourseControl />} />
          <Route path='reports' element={<Reports />} />
        </Route>



        <Route path='*' element={<PageNotFound />} />


      </Routes>
    </>
  )
}

export default App
