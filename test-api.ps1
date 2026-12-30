$base = "http://localhost:5000/api/tasks"
Write-Host "1. Health:"; Invoke-RestMethod "http://localhost:5000/api/health"
Write-Host "2. Validation (expect 400):"; try { Invoke-RestMethod -Method Post -Uri $base -ContentType "application/json" -Body '{}' } catch { Write-Host $_.Exception.Response.StatusCode.value__ }
Write-Host "3. Create:"; $c = Invoke-RestMethod -Method Post -Uri $base -ContentType "application/json" -Body '{"title":"Test Task","priority":"high","status":"todo"}'; $id = $c._id; Write-Host $id
Write-Host "4. Filter:"; Invoke-RestMethod "${base}?priority=high" | Select-Object title, priority, status
Write-Host "5. Update:"; Invoke-RestMethod -Method Put -Uri "$base/$id" -ContentType "application/json" -Body '{"status":"done"}' | Select-Object title, status
Write-Host "6. Invalid ID (expect 400):"; try { Invoke-RestMethod "$base/invalid-id" } catch { Write-Host $_.Exception.Response.StatusCode.value__ }
Write-Host "7. Delete:"; Invoke-RestMethod -Method Delete -Uri "$base/$id"
