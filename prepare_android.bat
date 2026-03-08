@echo off
echo Syncing keystore...
copy "c:\Users\yairo\OneDrive\Desktop\people_share_app\android-app\android.keystore" "c:\Users\yairo\OneDrive\Desktop\dino_game\android-app-dino\android.keystore"
echo Keystore copy result: %ERRORLEVEL%
echo Updating bubblewrap project...
call npx bubblewrap update --directory="android-app-dino"
echo Update result: %ERRORLEVEL%
