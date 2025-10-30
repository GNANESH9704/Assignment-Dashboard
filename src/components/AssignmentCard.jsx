import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressBar from './ProgressBar';
import ConfirmationModal from './ConfirmationModal';
import { Calendar, Clock, BookOpen, Trash2, Edit3, CheckCircle, PlayCircle, MoreVertical } from 'lucide-react';

const AssignmentCard = ({ assignment, onUpdate, onDelete, viewMode, index }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-300' };
      case 'medium': return { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-300' };
      case 'low': return { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' };
      default: return { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-300' };
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return { bg: 'bg-green-100', text: 'text-green-800', icon: '✅' };
      case 'in-progress': return { bg: 'bg-blue-100', text: 'text-blue-800', icon: '🔄' };
      case 'not-started': return { bg: 'bg-gray-100', text: 'text-gray-800', icon: '⏸️' };
      default: return { bg: 'bg-gray-100', text: 'text-gray-800', icon: '⏸️' };
    }
  };

  const handleStatusChange = (newStatus) => {
    onUpdate(assignment.id, { ...assignment, status: newStatus });
  };

  const handleProgressChange = (newProgress) => {
    let newStatus = assignment.status;
    if (newProgress === 100) newStatus = 'completed';
    else if (newProgress > 0) newStatus = 'in-progress';
    else newStatus = 'not-started';

    onUpdate(assignment.id, { 
      ...assignment, 
      progress: newProgress, 
      status: newStatus 
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysRemaining = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const isOverdue = new Date(assignment.dueDate) < new Date() && assignment.status !== 'completed';
  const daysRemaining = getDaysRemaining(assignment.dueDate);
  const priorityColors = getPriorityColor(assignment.priority);
  const statusColors = getStatusColor(assignment.status);

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
        delay: index * 0.1
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  if (viewMode === 'list') {
    return (
      <>
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          whileHover="hover"
          className="bg-white rounded-2xl shadow-lg border hover:shadow-2xl transition-all duration-300 overflow-hidden"
        >
          <div className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">{assignment.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors.bg} ${priorityColors.text}`}>
                    {assignment.priority.toUpperCase()}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <BookOpen className="h-4 w-4" />
                    <span>{assignment.course}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>Due: {formatDate(assignment.dueDate)}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>{assignment.estimatedHours}h estimated</span>
                  </div>
                </div>

                <p className="text-gray-700 mb-4 line-clamp-2">{assignment.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex-1 max-w-md">
                    <ProgressBar progress={assignment.progress} />
                    <div className="flex justify-between text-sm text-gray-600 mt-1">
                      <span>Progress</span>
                      <span className="font-semibold">{assignment.progress}%</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors.bg} ${statusColors.text}`}>
                      {assignment.status.replace('-', ' ').toUpperCase()}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setShowActions(!showActions)}
                      className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {showActions && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 pt-4 border-t border-gray-200"
                >
                  <div className="flex space-x-2">
                    {assignment.status !== 'completed' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleStatusChange('completed')}
                        className="flex items-center space-x-2 px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <CheckCircle className="h-4 w-4" />
                        <span>Mark Complete</span>
                      </motion.button>
                    )}
                    {assignment.status !== 'in-progress' && assignment.status !== 'completed' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleStatusChange('in-progress')}
                        className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <PlayCircle className="h-4 w-4" />
                        <span>Start</span>
                      </motion.button>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center space-x-2 px-3 py-2 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <Edit3 className="h-4 w-4" />
                      <span>Edit</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowDeleteModal(true)}
                      className="flex items-center space-x-2 px-3 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Delete</span>
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <ConfirmationModal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={() => {
            onDelete(assignment.id);
            setShowDeleteModal(false);
          }}
          title="Delete Assignment"
          message={`Are you sure you want to delete "${assignment.title}"? This action cannot be undone.`}
        />
      </>
    );
  }

  // Grid View
  return (
    <>
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover="hover"
        className={`bg-white rounded-2xl shadow-lg border hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer ${
          isOverdue ? 'border-red-300 ring-2 ring-red-200' : priorityColors.border
        }`}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex justify-between items-start mb-3">
            <h3 className="font-semibold text-lg text-gray-900 line-clamp-2 flex-1 mr-2">{assignment.title}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors.bg} ${priorityColors.text}`}>
              {assignment.priority.toUpperCase()}
            </span>
          </div>
          
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <BookOpen className="h-4 w-4" />
              <span>{assignment.course}</span>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors.bg} ${statusColors.text}`}>
              {assignment.status.replace('-', ' ').toUpperCase()}
            </span>
          </div>

          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Calendar className="h-4 w-4" />
              <span className={isOverdue ? 'text-red-600 font-semibold' : ''}>
                {formatDate(assignment.dueDate)}
                {isOverdue && ' ⚠️'}
              </span>
            </div>
            {!isOverdue && assignment.status !== 'completed' && (
              <span className="text-orange-600 font-medium">
                {daysRemaining > 0 ? `${daysRemaining}d left` : 'Due today'}
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="p-6 border-b border-gray-100">
          <p className="text-gray-700 text-sm line-clamp-3">{assignment.description}</p>
          
          {/* Tags */}
          {assignment.tags && (
            <div className="flex flex-wrap gap-2 mt-3">
              {assignment.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Progress */}
        <div className="p-6">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm font-bold text-gray-900">{assignment.progress}%</span>
          </div>
          <ProgressBar progress={assignment.progress} />
          <input
            type="range"
            min="0"
            max="100"
            value={assignment.progress}
            onChange={(e) => handleProgressChange(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-3 slider-thumb"
          />

          {/* Actions */}
          <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
            <div className="flex space-x-2">
              {assignment.status !== 'completed' && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStatusChange('completed');
                  }}
                  className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                  title="Mark Complete"
                >
                  <CheckCircle className="h-4 w-4" />
                </motion.button>
              )}
              {assignment.status !== 'in-progress' && assignment.status !== 'completed' && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStatusChange('in-progress');
                  }}
                  className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  title="Start Assignment"
                >
                  <PlayCircle className="h-4 w-4" />
                </motion.button>
              )}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                setShowDeleteModal(true);
              }}
              className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              title="Delete Assignment"
            >
              <Trash2 className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => {
          onDelete(assignment.id);
          setShowDeleteModal(false);
        }}
        title="Delete Assignment"
        message={`Are you sure you want to delete "${assignment.title}"? This action cannot be undone.`}
      />
    </>
  );
};

export default AssignmentCard;