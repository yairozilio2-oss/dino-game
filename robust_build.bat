@echo off
setlocal
echo Starting Dino Setup... > build_log.txt
date /t >> build_log.txt
time /t >> build_log.txt

:: 1. Deploy Web App
echo [1/4] Preparing Hosting...
echo "[1/4] Preparing Hosting..." >> build_log.txt
:: Using a separate site under existing project (very safe and fast)
set PARENT_PROJECT=dating-app-69980
set SITE_NAME=dino-game-%RANDOM%
echo Using Site Name: %SITE_NAME% >> build_log.txt

call firebase login:list >> build_log.txt 2>&1
call firebase hosting:sites:create %SITE_NAME% --project %PARENT_PROJECT% --non-interactive >> build_log.txt 2>&1
echo Site Create Exit Code: %ERRORLEVEL% >> build_log.txt

call firebase deploy --only hosting:%SITE_NAME% --project %PARENT_PROJECT% --non-interactive >> build_log.txt 2>&1
echo Deploy Exit Code: %ERRORLEVEL% >> build_log.txt

:: 2. Keystore Sync
echo [2/4] Syncing Keystore...
echo "[2/4] Syncing Keystore..." >> build_log.txt
mkdir android-app-dino 2>nul
copy /Y "..\people_share_app\android-app\android.keystore" "android-app-dino\android.keystore" >> build_log.txt 2>&1

:: 3. Generate Android
echo [3/4] Generating Android Code...
echo "[3/4] Generating Android Code..." >> build_log.txt
cd android-app-dino
call bubblewrap update --non-interactive >> ..\build_log.txt 2>&1
echo Bubblewrap Update Exit Code: %ERRORLEVEL% >> ..\build_log.txt
cd ..

:: 4. Build
echo [4/4] Building App...
echo "[4/4] Building App..." >> build_log.txt
cd android-app-dino
echo password | call bubblewrap build --non-interactive >> ..\build_log.txt 2>&1
echo Bubblewrap Build Exit Code: %ERRORLEVEL% >> ..\build_log.txt
cd ..

echo Done! Check build_log.txt for results.
pause
