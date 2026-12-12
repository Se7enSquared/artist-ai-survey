@echo off
cd /d "%~dp0"
echo Publishing your survey edits to GitHub Pages...
git add survey-config.js index.html README.md publish.bat
git commit -m "Update survey content"
git push
echo.
echo Done! Your live survey will update in ~15-30 seconds:
echo https://se7ensquared.github.io/artist-ai-survey/
pause
