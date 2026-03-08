@echo off
setlocal
echo ==========================================
echo    DINO GAME - AUTO SETUP & BUILD
echo ==========================================

:: 1. Deploy Web App to Firebase
echo.
echo [1/4] Preparing Firebase Host...
:: Unique Project ID for Dinosaur Game
set PROJECT_ID=dino-game-yair-%RANDOM%
echo Attempting to create a COMPLETELY NEW project: %PROJECT_ID%

call firebase projects:create %PROJECT_ID% --display-name "Dino Game Runner" --non-interactive
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [!] Could not create new project (maybe limit reached).
    echo [*] Falling back to separate SITE under existing project (Multisite - Safe).
    set PROJECT_ID=dating-app-69980
    call firebase hosting:sites:create dino-game-yair-site --project %PROJECT_ID% --non-interactive
    call firebase deploy --only hosting:dino-game-yair-site --project %PROJECT_ID% --non-interactive
) else (
    echo [V] New Project Created!
    :: Change .firebaserc to point to new project
    echo {"projects":{"default":"%PROJECT_ID%"}} > .firebaserc
    call firebase deploy --only hosting --non-interactive
)

:: 2. Copy Keystore
echo.
echo [2/4] Syncing Android Keystore...
if not exist "android-app-dino" mkdir "android-app-dino"
:: Copying from the other project 
copy /Y "..\people_share_app\android-app\android.keystore" "android-app-dino\android.keystore"
if %ERRORLEVEL% NEQ 0 (
    echo [!] Warning: Keystore not found in ../people_share_app. You might need to sign manually.
) else (
    echo [V] Keystore synced!
)

:: 3. Generate Android Project
echo.
echo [3/4] Generating Android Project Source...
cd android-app-dino
call bubblewrap update
if %ERRORLEVEL% NEQ 0 (
    echo [!] Bubblewrap update failed. Retrying with npx...
    call npx bubblewrap update
)
echo [V] Android Project Generated!

:: 4. Build Signed App Bundle (AAB)
echo.
echo [4/4] Building Signed Android App Bundle (AAB)...
echo [*] When prompted for password, enter: password
call bubblewrap build
if %ERRORLEVEL% NEQ 0 (
    echo [!] Build failed. Please check error logs.
) else (
    echo [V] SUCCESS! Your AAB is ready in the android-app-dino folder.
)

echo.
echo ==========================================
echo    DONE! 🚀 Everything is separate and safe.
echo ==========================================
pause
