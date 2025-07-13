# Registration Debug Guide and Working Model

## Common Causes of Registration Failure
- MongoDB not running or incorrect connection string in `.env`
- Backend server not running or not connected to MongoDB
- CORS issues blocking frontend requests
- Duplicate email causing 400 error
- Backend errors not properly sent or logged
- Frontend not handling error responses correctly
- Network or URL misconfiguration

## Backend Setup Checklist
1. Ensure MongoDB is running locally or accessible remotely.
2. Verify `.env` file contains correct `MONGODB_URI`, e.g.:
   ```
   MONGODB_URI=mongodb://localhost:27017/todo-list-tracker
   ```
3. Confirm backend server is running (`node src/app.js` or `npm start`).
4. Check backend logs for errors on registration attempts.
5. Confirm CORS middleware allows requests from frontend origin:
   ```js
   app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
   ```
6. Confirm routes are registered correctly:
   ```js
   app.use('/api/auth', authRoutes);
   ```
7. Confirm registration controller handles errors and returns messages:
   ```js
   try {
       // registration logic
   } catch (error) {
       console.error('Registration error:', error);
       res.status(500).json({ message: error.message || 'Server error' });
   }
   ```

## Frontend Setup Checklist
1. Confirm frontend is running (`npm start`).
2. Confirm API base URL matches backend URL:
   ```js
   const API_URL = 'http://localhost:5000/api';
   ```
3. Confirm registration API call:
   ```js
   export const registerUser = async (userData) => {
       const response = await api.post('/auth/register', userData);
       return response.data;
   };
   ```
4. Confirm error handling in Register.jsx:
   ```js
   try {
       const response = await registerUser({ username, email, password });
       localStorage.setItem('token', response.token);
       history.push('/dashboard');
   } catch (err) {
       setError(err.response?.data?.message || 'Registration failed');
   }
   ```
5. Check browser console and network tab for API request and response details.

## Testing Registration API
- Use Postman or curl to test POST `http://localhost:5000/api/auth/register` with JSON body:
  ```json
  {
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }
  ```
- Check response status and body for errors or success.

## Additional Debugging Tips
- Add detailed logging in backend registration controller.
- Check MongoDB logs for connection issues.
- Restart backend and frontend servers after changes.
- Clear browser cache or try incognito mode.

---

If you follow this guide and still face issues, please share:
- Backend server logs during registration attempt.
- Network tab details of registration API request and response.
- Your `.env` file (without sensitive info).
- Any error messages shown in browser console.

This will help diagnose and fix the registration failure effectively.
