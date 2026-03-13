@echo off
echo Starting Books Service (Port 4545)...
start cmd /k "cd books-service && node books.js"

echo Starting Customers Service (Port 5555)...
start cmd /k "cd customers-service && node customers.js"

echo Starting Orders Service (Port 6666)...
start cmd /k "cd orders-service && node orders.js"

echo Starting Frontend (Port 5173)...
start cmd /k "cd frontend && npm run dev -- --open"

echo All services and frontend have been launched!
