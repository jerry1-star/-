import React from 'react';
import { Sidebar, Header } from '../components';
import { cn } from '../lib/utils';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Layout() {
  const location = useLocation();
  const isTeacher = location.pathname.startsWith('/teacher');
  const isStudent = location.pathname.startsWith('/student');
  const isAdmin = location.pathname.startsWith('/admin');
  
  let role: 'teacher' | 'student' | 'admin' = 'teacher';
  if (isStudent) role = 'student';
  if (isAdmin) role = 'admin';

  const title = isAdmin ? "系统管理后台" : "BoTrix BEM 数字教材云平台";

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar role={role} />
      <div className={cn("flex-1 flex flex-col ml-64 transition-all duration-300", "bg-background")}>
        <Header title={title} />
        <main className="flex-1 flex flex-col p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="w-full flex-1 flex flex-col max-w-7xl mx-auto"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
