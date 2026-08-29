import React, { useState } from 'react';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };

    setTodos([...todos, newTask]);
    setInputValue('');
  };

  const handleToggleComplete = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(updatedTodos);
  };

  const handleDelete = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '20px', 
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' 
    }}>
      
      <div style={{ 
        width: '100%', 
        maxWidth: '450px', 
        backgroundColor: '#ffffff', 
        padding: '32px', 
        borderRadius: '24px', 
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' 
      }}>
        <h2 style={{ 
          textAlign: 'center', 
          margin: '0 0 24px 0', 
          color: '#1f2937', 
          fontSize: '28px', 
          fontWeight: '800',
          letterSpacing: '-0.5px'
        }}>
          Daily Tasks
        </h2>

        <form onSubmit={handleAddTodo} style={{ display: 'flex', gap: '12px', marginBottom: '30px' }}>
          <input 
            type="text" 
            placeholder="What needs to be done?" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={{ 
              flex: 1, 
              padding: '14px 16px', 
              borderRadius: '12px', 
              border: '2px solid #e5e7eb', 
              fontSize: '15px',
              outline: 'none',
              transition: 'border-color 0.2s',
              backgroundColor: '#f9fafb'
            }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
          />
          <button 
            type="submit" 
            style={{ 
              padding: '14px 24px', 
              backgroundColor: '#667eea', 
              color: 'white', 
              border: 'none', 
              borderRadius: '12px', 
              cursor: 'pointer', 
              fontWeight: '600',
              fontSize: '15px',
              boxShadow: '0 4px 6px -1px rgba(102, 126, 234, 0.4)'
            }}
          >
            Add
          </button>
        </form>

        {todos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px 0', color: '#9ca3af' }}>
            <p style={{ margin: 0, fontSize: '15px' }}>You're all caught up!</p>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px' }}>Add a task to get started.</p>
          </div>
        ) : (
          <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {todos.map((todo) => (
              <li 
                key={todo.id} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between', 
                  padding: '16px', 
                  borderRadius: '12px',
                  backgroundColor: todo.completed ? '#f3f4f6' : '#ffffff',
                  border: '1px solid',
                  borderColor: todo.completed ? '#e5e7eb' : '#e5e7eb',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <input 
                    type="checkbox" 
                    checked={todo.completed}
                    onChange={() => handleToggleComplete(todo.id)}
                    style={{ 
                      width: '20px', 
                      height: '20px', 
                      cursor: 'pointer',
                      accentColor: '#10b981'
                    }}
                  />
                  <span style={{ 
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? '#9ca3af' : '#374151',
                    fontSize: '15px',
                    fontWeight: '500',
                    transition: 'all 0.2s ease'
                  }}>
                    {todo.text}
                  </span>
                </div>

                <button 
                  onClick={() => handleDelete(todo.id)}
                  style={{ 
                    backgroundColor: '#fee2e2', 
                    color: '#ef4444', 
                    border: 'none', 
                    padding: '8px 12px', 
                    borderRadius: '8px', 
                    cursor: 'pointer', 
                    fontSize: '13px',
                    fontWeight: '600'
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      
    </div>
  );
}