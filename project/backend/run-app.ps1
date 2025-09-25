Write-Host "Starting Altius Academy Backend..." -ForegroundColor Green
Write-Host ""
Write-Host "Server will start on: http://localhost:8080/api" -ForegroundColor Yellow
Write-Host "Swagger UI: http://localhost:8080/swagger-ui.html" -ForegroundColor Yellow
Write-Host "H2 Console: http://localhost:8080/h2-console" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Red
Write-Host ""

mvn spring-boot:run