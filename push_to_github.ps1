Write-Host "Initializing Git Repository..."
git init
git add .
git commit -m "Initial commit for SuManix Vercel deployment"
git branch -M main
Write-Host "Adding Remote Origin..."
git remote add origin https://github.com/prajwalsuresh16/SuManix.git
Write-Host "Pushing to GitHub..."
git push -u origin main
Write-Host "Done! Press any key to exit."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
