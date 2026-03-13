# Microservices with Node.js & React

This project contains 4 main parts:
1. **Books Service** (Node.js/Express API matching Books)
2. **Customers Service** (Node.js/Express API matching Customers)
3. **Orders Service** (Node.js/Express API for Orders with Aggregation)
4. **Frontend** (React + Vite Web App)

## Local Development
Run the predefined `start-all.bat` script to start the entire environment.

## Deployment to Vercel (Monorepo setup)

You can deploy all 4 parts of this application on Vercel for free.

1. **Push to GitHub:** Commit all files and push this entire folder to a new GitHub repository.
2. **Import in Vercel:** Go to Vercel, click "Add New Project", and select your GitHub repository.
3. **Deploy Books Service:** 
   - Before clicking deploy, click **"Edit"** next to "Root Directory".
   - Select `books-service`.
   - Click Deploy.
4. **Deploy Customers Service:** 
   - Go back to Vercel dashboard, Add New Project, select the *same* GitHub repository.
   - Edit "Root Directory" to `customers-service`.
   - Click Deploy.
5. **Deploy Orders Service:**
   - Add New Project -> select the *same* repo.
   - Edit "Root Directory" to `orders-service`.
   - Go to **Environment Variables**:
     - Key: `CUSTOMERS_API_URL` -> Value: `https://your-customers-app.vercel.app` (URL from step 4)
     - Key: `BOOKS_API_URL` -> Value: `https://your-books-app.vercel.app` (URL from step 3)
   - Click Deploy.
6. **Deploy Frontend:**
   - Add New Project -> select the *same* repo.
   - Edit "Root Directory" to `frontend`.
   - Go to **Environment Variables**:
     - Key: `VITE_API_BOOKS` -> Value: `https://your-books-app.vercel.app`
     - Key: `VITE_API_CUSTOMERS` -> Value: `https://your-customers-app.vercel.app`
     - Key: `VITE_API_ORDERS` -> Value: `https://your-orders-app.vercel.app`
   - Click Deploy.
