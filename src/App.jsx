import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout/Layout'
import Register from './Register/Register'
import Login from './Login/Login'
import Home from './Home/Home'
import Notfound from './NotFound/Notfound'
import { Toaster } from 'react-hot-toast'
import '@fortawesome/fontawesome-free/css/all.min.css';
import CommentsDetils from './PostCommentDetils/CommentsDetils'
import { UserProviderAPI } from './UseContext/ShareContexstProvider'
import Profile from './Profile/Profile'
import EditProfile from './EditProfil/EditProfile'
import ProtictedRouting from './ProtecyedRouting/ProtictedRouting'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

export default function App() {
  const Router = createBrowserRouter([
    {
      path: "", element: <Layout />, children: [
        { index: true, element: <ProtictedRouting><Home /></ProtictedRouting> },
        { path: "CommentsDetils/:id", element: <ProtictedRouting><CommentsDetils /> </ProtictedRouting> },
        { path: "profile", element: <ProtictedRouting> <Profile /> </ProtictedRouting> },
        { path: "editProfile", element: <ProtictedRouting> <EditProfile /> </ProtictedRouting> },
        { path: "register", element: <Register /> },
        { path: "login", element: <Login /> },
        { path: "*", element: <Notfound /> }
      ]
    }
  ]);

  const queryClient = new QueryClient(); // ✅ هيشتغل دلوقتي

  return (
    <div>
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools />
        <UserProviderAPI>
          <RouterProvider router={Router} />
          <Toaster />
        </UserProviderAPI>
      </QueryClientProvider>
    </div>
  )
}
