@echo off
echo Attempting to create hosting site...
call firebase hosting:sites:create dino-game-yair-final --project dating-app-69980 --non-interactive
echo Site creation result: %ERRORLEVEL%
echo Attempting deployment...
call firebase deploy --only hosting:dino-game-yair-final --project dating-app-69980 --non-interactive
echo Deployment result: %ERRORLEVEL%
