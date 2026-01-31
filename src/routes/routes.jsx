import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/Layout'
import LandingPage from '../components/LandingPage 2'
import AboutPage from '../components/AboutPage'
import ContactPage from '../components/ContactForm'
import Dashboard from '../components/Dashboard'
import TransactionPage from '../components/Transactions/TransactionPage'
import WalletXAIChat from '../WalletXAi/WalletXAIChat'

import NotFound from '../components/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'contact',
        element: <ContactPage />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
  {
    // Transaction page without navbar
    path: 'transaction/evm/:address',
    element: <TransactionPage />,
  },
  {
    // AI Chat page without navbar
    path: 'walletx-ai/:walletAddress',
    element: <WalletXAIChat />,
  },
])