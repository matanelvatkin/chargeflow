import React from 'react';
import './index.css';
import { RouterProvider } from 'react-router-dom';
import { router } from './config/routes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient(); 
const App: React.FC = () => {
  return (
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
  </QueryClientProvider>)
};

export default App;