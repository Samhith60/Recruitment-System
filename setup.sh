#!/bin/bash

echo "🚀 Setting up Recruitment System..."

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cp .env.example .env
cd ..

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cp .env.example .env
cd ..

echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Review and update environment variables in backend/.env and frontend/.env"
echo "2. Run 'npm run dev' to start both servers"
echo "3. Open http://localhost:3000 in your browser"
echo ""
echo "Happy coding! 🎉"
