import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AssignmentCard from './AssignmentCard';
import { Filter, SortAsc, Grid, List } from 'lucide-react';

const AssignmentList = ({ assignments, onUpdateAssignment, onDeleteAssignment, filter, onFilterChange }) => {
  const [sortBy, setSortBy] = useState('dueDate');
  const [sortOrder, setSortOrder] = useState('asc');
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter and search assignments
  const filteredAssignments = useMemo(() => {
    return assignments.filter(assignment => {
      const matchesFilter = filter === 'all' || assignment.status === filter;
      const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           assignment.course.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [assignments, filter, searchTerm]);

  // Sort assignments
  const sortedAssignments = useMemo(() => {
    return [...filteredAssignments].sort((a, b) => {
      let aValue, bValue;

      switch (sortBy) {
        case 'dueDate':
          aValue = new Date(a.dueDate);
          bValue = new Date(b.dueDate);
          break;
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          aValue = priorityOrder[a.priority];
          bValue = priorityOrder[b.priority];
          break;
        case 'progress':
          aValue = a.progress;
          bValue = b.progress;
          break;
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredAssignments, sortBy, sortOrder]);

  const getStatusCount = (status) => {
    return assignments.filter(assignment => assignment.status === status).length;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 mt-16">
      {/* Stats Cards */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {[
          { label: 'Total', count: assignments.length, color: 'border-blue-500', bg: 'bg-blue-50' },
          { label: 'Completed', count: getStatusCount('completed'), color: 'border-green-500', bg: 'bg-green-50' },
          { label: 'In Progress', count: getStatusCount('in-progress'), color: 'border-yellow-500', bg: 'bg-yellow-50' },
          { label: 'Not Started', count: getStatusCount('not-started'), color: 'border-red-500', bg: 'bg-red-50' }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`${stat.bg} rounded-xl p-6 shadow-lg border-l-4 ${stat.color} hover-lift`}
          >
            <h3 className="text-lg font-semibold text-gray-700">{stat.label}</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">{stat.count}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Controls */}
      <motion.div 
        className="bg-white rounded-2xl shadow-lg p-6 mb-8 glass-effect"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {[
              { value: 'all', label: 'All', count: assignments.length },
              { value: 'not-started', label: 'Not Started', count: getStatusCount('not-started') },
              { value: 'in-progress', label: 'In Progress', count: getStatusCount('in-progress') },
              { value: 'completed', label: 'Completed', count: getStatusCount('completed') }
            ].map((item) => (
              <motion.button
                key={item.value}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onFilterChange(item.value)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2 ${
                  filter === item.value
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>{item.label}</span>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  filter === item.value ? 'bg-white/20' : 'bg-gray-300'
                }`}>
                  {item.count}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Search and Controls */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            {/* Search */}
            <input
              type="text"
              placeholder="Search assignments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />

            {/* View Mode */}
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              {[
                { mode: 'grid', icon: Grid },
                { mode: 'list', icon: List }
              ].map(({ mode, icon: Icon }) => (
                <motion.button
                  key={mode}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setViewMode(mode)}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === mode
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </motion.button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="dueDate">Due Date</option>
                <option value="priority">Priority</option>
                <option value="progress">Progress</option>
                <option value="title">Title</option>
              </select>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                <SortAsc className={`h-4 w-4 transition-transform ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Assignment Grid/List */}
      <AnimatePresence mode="wait">
        {sortedAssignments.length === 0 ? (
          <motion.div
            key="empty-state"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No assignments found</h3>
            <p className="text-gray-500 max-w-md mx-auto">
              {searchTerm ? 'Try adjusting your search terms or filters.' : 'Create your first assignment to get started!'}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="assignments"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className={viewMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
              : "space-y-4"
            }
          >
            {sortedAssignments.map((assignment, index) => (
              <AssignmentCard
                key={assignment.id}
                assignment={assignment}
                onUpdate={onUpdateAssignment}
                onDelete={onDeleteAssignment}
                viewMode={viewMode}
                index={index}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AssignmentList;