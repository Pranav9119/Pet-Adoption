@echo off
echo Starting Pet Adoption Management System...
echo.

echo Starting Spring Boot Backend...
cd springapp
start "Spring Boot Backend" cmd /k "mvnw spring-boot:run"
cd ..

echo.
echo Starting React Frontend...
cd reactapp
start "React Frontend" cmd /k "npm start"
cd ..

echo.
echo Both applications are starting...
echo Backend: http://localhost:8080
echo Frontend: http://localhost:8081
echo.
echo Press any key to exit this launcher...
pause > nul
