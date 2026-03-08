@echo off
echo Starting Firebase setup...
call firebase projects:create dino-game-yair-fixed --display-name "Dino Game Fixed" --non-interactive
echo Create project result: %ERRORLEVEL%
call firebase deploy --only hosting --project dino-game-yair-fixed --non-interactive
echo Deploy result: %ERRORLEVEL%
