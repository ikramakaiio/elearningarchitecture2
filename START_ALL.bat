@echo off
echo ========================================
echo  E-Learning Platform - Demarrage Auto
echo ========================================
echo.

echo [1/5] Demarrage Discovery Service (Eureka)...
cd /d "%~dp0discovery-service"
start "Discovery-Service" powershell -NoExit -Command ".\mvnw.cmd spring-boot:run"

echo Attente de 30 secondes pour Eureka...
timeout /t 30 /nobreak

echo.
echo [2/5] Demarrage Gateway Service...
cd /d "%~dp0gateway-service"
start "Gateway-Service" powershell -NoExit -Command ".\mvnw.cmd spring-boot:run"

echo.
echo [3/5] Demarrage User Service...
cd /d "%~dp0User-service"
start "User-Service" powershell -NoExit -Command ".\mvnw.cmd spring-boot:run"

echo.
echo [4/5] Demarrage Cours Service...
cd /d "%~dp0Cours-service"
start "Cours-Service" powershell -NoExit -Command ".\mvnw.cmd spring-boot:run"

echo.
echo [5/5] Demarrage Inscription Service...
cd /d "%~dp0Inscription-service"
start "Inscription-Service" powershell -NoExit -Command ".\mvnw.cmd spring-boot:run"

echo.
echo ========================================
echo  Tous les services sont en cours de demarrage!
echo ========================================
echo.
echo Attendez 2-3 minutes que tous les services soient prets.
echo.
echo Verifications:
echo - Eureka Dashboard: http://localhost:8761
echo - Gateway API: http://localhost:8085/api/etudiants
echo.
echo Frontend: 
echo   file:///C:/Users/hp/Desktop/EL-api-architecture/frontend/login.html
echo.
pause
