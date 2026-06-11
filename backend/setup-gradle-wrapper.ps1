# Download and setup Gradle wrapper
Set-Location "c:\Users\lokesh\Desktop\WebAppTeamManagement\backend"

Write-Host "Downloading Gradle 8.5..."
$url = "https://services.gradle.org/distributions/gradle-8.5-bin.zip"
$outfile = "gradle-8.5-bin.zip"

Invoke-WebRequest -Uri $url -OutFile $outfile -Verbose

Write-Host "Extracting Gradle..."
Expand-Archive -Path $outfile -DestinationPath "." -Force

Write-Host "Copying gradle-wrapper.jar..."
Copy-Item "gradle-8.5\lib\gradle-wrapper-8.5.jar" "gradle\wrapper\gradle-wrapper.jar" -Force

Write-Host "Cleaning up..."
Remove-Item $outfile -Force
Remove-Item "gradle-8.5" -Recurse -Force

Write-Host "Done! Gradle wrapper is ready."
Write-Host "Testing gradle wrapper..."
.\gradlew.bat --version
