@echo off

echo 🚀 Setting up Recruitment System...

REM Install root dependencies
echo 📦 Installing root dependencies...
call npm install

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
copy .env.example .env
cd ..

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd frontend
call npm install
copy .env.example .env
cd ..

echo ✅ Setup complete!
echo.
echo 📝 Next steps:
echo 1. Review and update environment variables in backend\.env and frontend\.env
echo 2. Run 'npm run dev' to start both servers
echo 3. Open http://localhost:3000 in your browser
echo.
echo Happy coding! 🎉
