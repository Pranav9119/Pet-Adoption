@echo off
echo Copying Luna dog image to React app...
echo.

echo Source: C:\Users\pranavsai kumar\Downloads\n2.jpg
echo Destination: reactapp\public\images\luna-dog.jpg
echo.

copy "C:\Users\pranavsai kumar\Downloads\n2.jpg" "reactapp\public\images\luna-dog.jpg"

if %errorlevel% equ 0 (
    echo.
    echo Success! Luna dog image has been copied.
    echo The image will now display correctly in your app.
) else (
    echo.
    echo Error copying file. Please check:
    echo 1. The source file exists at C:\Users\pranavsai kumar\Downloads\n2.jpg
    echo 2. You have permission to copy files
    echo 3. The destination folder exists
)

echo.
pause
