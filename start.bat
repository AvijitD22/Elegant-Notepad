@echo off
echo Starting MERN Notepad App...
echo.
echo Make sure MongoDB is running on your system!
echo.
echo Starting backend server...
start cmd /k "npm run dev"
timeout /t 3 /nobreak > nul
echo.
echo Starting React frontend...
start cmd /k "cd client && npm start"
echo.
echo Both servers are starting up...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause
