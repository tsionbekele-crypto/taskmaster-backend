import request from 'supertest';
import app from '../../app';
import pool from '../../db/pool';

describe('Task Management API', () => {
  let adminToken: string;
  let userToken: string;
  let userId: string;
  let taskId: string;

  beforeAll(async () => {
    // Clean up and setup test data if possible
    // Note: This requires a live DB connection
  });

  afterAll(async () => {
    await pool.end();
  });

  describe('Auth Endpoints', () => {
    const testUser = {
      username: `testuser_${Date.now()}`,
      password: 'password123',
      role: 'user'
    };

    it('should register a new user', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send(testUser);
      
      expect(res.status).toBe(201);
      expect(res.body.user).toHaveProperty('id');
      userId = res.body.user.id;
    });

    it('should login the user and return a token', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          username: testUser.username,
          password: testUser.password
        });
      
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('token');
      userToken = res.body.token;
    });
  });

  describe('Task Endpoints', () => {
    it('should create a new task', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          title: 'Test Task',
          description: 'Testing integration'
        });
      
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('id');
      taskId = res.body.id;
    });

    it('should get tasks for authenticated user', async () => {
      const res = await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${userToken}`);
      
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.tasks)).toBe(true);
    });

    it('should search tasks by title', async () => {
      const res = await request(app)
        .get('/api/tasks?search=Test')
        .set('Authorization', `Bearer ${userToken}`);
      
      expect(res.status).toBe(200);
      expect(res.body.tasks.some((t: any) => t.title.includes('Test'))).toBe(true);
    });

    it('should update a task', async () => {
      const res = await request(app)
        .put(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          status: 'completed'
        });
      
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('completed');
    });

    it('should delete a task', async () => {
      const res = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${userToken}`);
      
      expect(res.status).toBe(200);
    });
  });
});
