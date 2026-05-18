import React, { useReducer, useEffect } from 'react';
import { useProjectContext } from './ProjectDetailPage';
import styles from './TaskBoardPage.module.css';

interface Task {
  id: string;
  title: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  projectId: string;
}

// 💡 INTERVIEW: Discriminated Unions for useReducer actions.
// This guarantees type safety in the reducer switch statement.
type Action = 
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'MOVE_TASK'; payload: { taskId: string; newStatus: Task['status'] } }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string };

function boardReducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case 'SET_TASKS':
      return action.payload;
    case 'MOVE_TASK':
      return state.map(task => 
        task.id === action.payload.taskId 
          ? { ...task, status: action.payload.newStatus } 
          : task
      );
    case 'ADD_TASK':
      return [...state, action.payload];
    case 'DELETE_TASK':
      return state.filter(t => t.id !== action.payload);
    default:
      return state;
  }
}

export default function TaskBoardPage() {
  const { project } = useProjectContext();
  const [tasks, dispatch] = useReducer(boardReducer, []);
  
  // Fetch initial tasks
  useEffect(() => {
    let active = true;
    fetch(`http://localhost:5001/api/tasks?projectId=${project.id}`)
      .then(res => res.json())
      .then(data => {
        if (active) dispatch({ type: 'SET_TASKS', payload: data });
      })
      .catch(console.error);
    return () => { active = false; };
  }, [project.id]);

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  const handleDrop = async (e: React.DragEvent, status: Task['status']) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    
    // Optimistic UI Update
    dispatch({ type: 'MOVE_TASK', payload: { taskId, newStatus: status } });

    // Sync with server
    try {
      await fetch(`http://localhost:5001/api/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
    } catch (err) {
      // Revert if failed (simplified, in reality we'd need the old status)
      console.error('Failed to update task status');
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Required to allow dropping
  };

  const columns: { title: string; status: Task['status'] }[] = [
    { title: 'To Do', status: 'TODO' },
    { title: 'In Progress', status: 'IN_PROGRESS' },
    { title: 'Done', status: 'DONE' }
  ];

  return (
    <div className={styles.board}>
      {columns.map(col => (
        <div 
          key={col.status} 
          className={styles.column}
          onDrop={(e) => handleDrop(e, col.status)}
          onDragOver={handleDragOver}
        >
          <div className={styles.columnHeader}>
            <h3>{col.title}</h3>
            <span className={styles.count}>
              {tasks.filter(t => t.status === col.status).length}
            </span>
          </div>
          
          <div className={styles.taskList}>
            {tasks
              .filter(t => t.status === col.status)
              .map(task => (
                <div 
                  key={task.id} 
                  className={styles.taskCard}
                  draggable
                  onDragStart={(e) => handleDragStart(e, task.id)}
                >
                  {task.title}
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
