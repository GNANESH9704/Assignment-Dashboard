import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Plus, Bell, Search, User } from 'lucide-react';

const Header = ({ onAddAssignment, assignments }) => {
  const [scrolled, setScrolled] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const pendingAssignments = assignments.filter(a => a.status !== 'completed').length;
  const overdueAssignments = assignments.filter(a => 
    new Date(a.dueDate) < new Date() && a.status !== 'completed'
  ).length;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-effect shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <motion.div 
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gradient">StudyFlow</h1>
              <p className="text-xs text-gray-500">Assignment Dashboard</p>
            </div>
          </motion.div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search assignments..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 backdrop-blur-sm"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.div 
              className="text-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-sm font-medium text-gray-600">Pending</div>
              <div className="text-lg font-bold text-blue-600">{pendingAssignments}</div>
            </motion.div>
            <motion.div 
              className="text-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-sm font-medium text-gray-600">Overdue</div>
              <div className="text-lg font-bold text-red-600">{overdueAssignments}</div>
            </motion.div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            {/* Notifications */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowNotification(!showNotification)}
              className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Bell className="h-5 w-5" />
              {overdueAssignments > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
                >
                  {overdueAssignments}
                </motion.span>
              )}
            </motion.button>

            {/* Add Assignment Button */}
            <motion.button
              onClick={onAddAssignment}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2 group"
            >
              <Plus className="h-4 w-4 group-hover:rotate-90 transition-transform duration-300" />
              <span>New Assignment</span>
            </motion.button>

            {/* User Avatar */}
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="p-2 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full shadow-lg cursor-pointer"
            >
              <User className="h-5 w-5 text-white" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Notification Dropdown */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-4 top-16 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4"
          >
            <h3 className="font-semibold text-gray-900 mb-3">Notifications</h3>
            {overdueAssignments > 0 ? (
              <div className="space-y-2">
                <div className="flex items-center space-x-3 p-2 bg-red-50 rounded-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-red-700">
                    {overdueAssignments} assignment{overdueAssignments > 1 ? 's' : ''} overdue
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-2">No new notifications</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;