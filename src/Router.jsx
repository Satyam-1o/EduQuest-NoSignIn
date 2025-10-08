import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Jungle from './pages/jungle/Jungle'
import Zoo from './pages/zoo/Zoo'
import ErrorPage from './components/ErrorPage'
import IntroVideo from './pages/IntroVideo'
import AllCourses from './pages/AllCourses'
import ScrollToTop from './components/ScrollToTop'
import SelectAge from './pages/SelectAge'
import Dashboard from './pages/Dashboard'
import Leaderboard from './pages/Leaderboard'
import ComingSoon from './pages/ComingSoon'

const Router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <ScrollToTop />
        <Home />
      </>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/courses",
    element: (
      <>
        <ScrollToTop />
        <Courses />
      </>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/intro",
    element: (
      <>
        <ScrollToTop />
        <IntroVideo />
      </>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/all-courses",
    element: (
      <>
        <ScrollToTop />
        <AllCourses />
      </>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/courses/zoo",
    element: (
      <>
        <ScrollToTop />
        <Zoo />
      </>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/courses/jungle",
    element: (
      <>
        <ScrollToTop />
        <Jungle />
      </>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/select-age",
    element: (
      <>
        <ScrollToTop />
        <SelectAge />
      </>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/dashboard",
    element: (
      <>
        <ScrollToTop />
        <Dashboard />
      </>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/leaderboard",
    element: (
      <>
        <ScrollToTop />
        <Leaderboard />
      </>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/courses/coming-soon",
    element: (
      <>
        <ScrollToTop />
        <ComingSoon />
      </>
    ),
    errorElement: <ErrorPage />
  },
])

export default Router
