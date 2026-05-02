import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

dotenv.config();

/**
 * MOCK POSTGRESQL DATABASE
 * In this environment, we simulate a PostgreSQL connection using internal in-memory storage.
 * This allows the backend exercise to run successfully without a real DB server.
 */

// Internal shared state for the mock DB
const mockData: {
  users: any[];
  tasks: any[];
} = {
  users: [],
  tasks: []
};

// Seed initial admin user
(async () => {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  mockData.users.push({
    id: '00000000-0000-4000-a000-000000000001',
    username: 'admin',
    password: hashedPassword,
    role: 'admin',
    created_at: new Date().toISOString()
  });
})();

const pool = {
  query: async (queryText: string, values: any[] = []) => {
    const text = queryText.trim().toUpperCase();

    // -- USER QUERIES --
    if (text.startsWith('SELECT * FROM USERS WHERE USERNAME = $1')) {
      const user = mockData.users.find(u => u.username === values[0]);
      return { rows: user ? [user] : [] };
    }

    if (text.startsWith('SELECT ID, USERNAME, ROLE, CREATED_AT FROM USERS WHERE ID = $1')) {
      const user = mockData.users.find(u => u.id === values[0]);
      return { rows: user ? [user] : [] };
    }

    if (text.startsWith('SELECT ID, USERNAME, ROLE, CREATED_AT FROM USERS ORDER BY CREATED_AT DESC')) {
      return { rows: [...mockData.users].sort((a, b) => b.created_at.localeCompare(a.created_at)) };
    }

    if (text.startsWith('INSERT INTO USERS')) {
      const [id, username, password, role] = values;
      const newUser = { id, username, password, role, created_at: new Date().toISOString() };
      mockData.users.push(newUser);
      return { rows: [newUser] };
    }

    if (text.startsWith('UPDATE USERS SET ROLE = $1')) {
      const [role, userId] = values;
      const user = mockData.users.find(u => u.id === userId);
      if (user) user.role = role;
      return { rows: user ? [user] : [] };
    }

    // -- TASK QUERIES --
    if (text.startsWith('SELECT * FROM TASKS')) {
      let filtered = [...mockData.tasks];

      if (text.includes('WHERE ID = $1')) {
        const task = mockData.tasks.find(t => t.id === values[0]);
        return { rows: task ? [task] : [] };
      }

      // Handle search and status filters (simplified mock logic)
      // Usually, real model would filter user results after getting all
      // But we can implement a basic filter here to mimic DB-level search
      if (text.includes('LOWER(TITLE) LIKE')) {
        const searchVal = values[0]?.replace(/%/g, '').toLowerCase();
        filtered = filtered.filter(t => t.title.toLowerCase().includes(searchVal));
      }

      if (text.includes('STATUS =')) {
        const statusVal = values[values.length - 1]; // status is typically the last param if search is present
        filtered = filtered.filter(t => t.status === statusVal);
      }

      return { rows: filtered.sort((a, b) => b.created_at.localeCompare(a.created_at)) };
    }

    if (text.startsWith('INSERT INTO TASKS')) {
      const [id, title, description, status, user_id] = values;
      const newTask = { 
        id, title, description, status, user_id, 
        created_at: new Date().toISOString(), 
        updated_at: new Date().toISOString() 
      };
      mockData.tasks.push(newTask);
      return { rows: [newTask] };
    }

    if (text.startsWith('UPDATE TASKS SET')) {
      // Find the ID (always last param in our model implementation)
      const taskId = values[values.length - 1];
      const taskIndex = mockData.tasks.findIndex(t => t.id === taskId);
      
      if (taskIndex !== -1) {
        // Simplified update logic for the mock
        // In a real app, we'd parse the query to see which fields are being set
        // But for this exercise, we can just merge what we received
        // Note: values[0] could be title, values[1] description, etc.
        // For simplicity, we just assume the model passed specific updates
        if (text.includes('STATUS =')) {
          const statusIdx = queryText.indexOf('status =') !== -1 ? queryText.split('status =')[1].match(/\$(\d+)/)?.[1] : null;
          if (statusIdx) mockData.tasks[taskIndex].status = values[parseInt(statusIdx) - 1];
        }
        if (text.includes('TITLE =')) {
           const titleIdx = queryText.split('title =')[1].match(/\$(\d+)/)?.[1];
           if (titleIdx) mockData.tasks[taskIndex].title = values[parseInt(titleIdx) - 1];
        }
        if (text.includes('DESCRIPTION =')) {
           const descIdx = queryText.split('description =')[1].match(/\$(\d+)/)?.[1];
           if (descIdx) mockData.tasks[taskIndex].description = values[parseInt(descIdx) - 1];
        }
        
        mockData.tasks[taskIndex].updated_at = new Date().toISOString();
        return { rows: [mockData.tasks[taskIndex]] };
      }
      return { rows: [] };
    }

    if (text.startsWith('DELETE FROM TASKS')) {
      const taskId = values[0];
      mockData.tasks = mockData.tasks.filter(t => t.id !== taskId);
      return { rows: [] };
    }

    return { rows: [] };
  },
  on: (event: string, callback: any) => {
    // No-op for events
  },
  end: async () => {
    // No-op for ending connection
  }
};

export default pool;
