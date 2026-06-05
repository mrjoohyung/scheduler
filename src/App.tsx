/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { UserType } from './types';
import UserSelection from './components/UserSelection';
import TodoApp from './components/TodoApp';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserType | null>(() => {
    const saved = localStorage.getItem('current_user');
    return (saved === 'jian' || saved === 'soan' || saved === 'mom') ? (saved as UserType) : null;
  });

  const handleSelectUser = (user: UserType) => {
    setCurrentUser(user);
    localStorage.setItem('current_user', user);
  };

  const handleGoHome = () => {
    setCurrentUser(null);
    localStorage.removeItem('current_user');
  };

  return (
    <div className="min-h-screen bg-slate-50 antialiased overflow-x-hidden selection:bg-pink-300 selection:text-white">
      <AnimatePresence mode="wait">
        {currentUser ? (
          <motion.div
            key={`app_${currentUser}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            <TodoApp userId={currentUser} onGoHome={handleGoHome} />
          </motion.div>
        ) : (
          <motion.div
            key="selection_screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full"
          >
            <UserSelection onSelectUser={handleSelectUser} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
