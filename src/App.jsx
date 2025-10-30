import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import AssignmentList from './components/AssignmentList';
import CreateAssignment from './components/CreateAssignment';
import { assignments as initialAssignments } from './data/mockData';

function App() {
  const [assignments, setAssignments] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filter, setFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setAssignments(initialAssignments);
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleCreateAssignment = (newAssignment) => {
    setAssignments(prev => [newAssignment, ...prev]);
  };

  const handleUpdateAssignment = (id, updatedAssignment) => {
    setAssignments(prev => 
      prev.map(assignment => 
        assignment.id === id ? updatedAssignment : assignment
      )
    );
  };

  const handleDeleteAssignment = (id) => {
    setAssignments(prev => 
      prev.filter(assignment => assignment.id !== id)
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.2, 1]
            }}
            transition={{
              rotate: {
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              },
              scale: {
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center"
          >
            <span className="text-white text-2xl">📚</span>
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading Dashboard</h2>
          <p className="text-gray-600">Preparing your assignments...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header 
        onAddAssignment={() => setShowCreateModal(true)} 
        assignments={assignments}
      />
      
      <AnimatePresence mode="wait">
        <motion.div
          key="content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <AssignmentList
            assignments={assignments}
            onUpdateAssignment={handleUpdateAssignment}
            onDeleteAssignment={handleDeleteAssignment}
            filter={filter}
            onFilterChange={setFilter}
          />
        </motion.div>
      </AnimatePresence>

      <CreateAssignment
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateAssignment}
      />
    </div>
  );
}

export default App;