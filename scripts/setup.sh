#!/bin/bash
set -e

echo ""
echo "╔══════════════════════════════════╗"
echo "║   Daraja Digital — Dev Setup     ║"
echo "╚══════════════════════════════════╝"
echo ""

# 1. Check Node version
node_version=$(node -v | cut -d. -f1 | tr -d 'v')
if [ "$node_version" -lt 18 ]; then
  echo "Node 18+ required. Current: $(node -v)"
  exit 1
fi
echo "Node $(node -v)"

# 2. Copy env file
if [ ! -f .env.local ]; then
  cp .env.example .env.local
  echo "Created .env.local from .env.example"
else
  echo ".env.local already exists (skipping)"
fi

# 3. Install dependencies
echo "Installing dependencies..."
npm install
echo "Dependencies installed"

# 4. Generate Prisma client
echo "Generating Prisma client..."
npx prisma generate
echo "Prisma client generated"

# 5. Push schema to SQLite
echo "Setting up database..."
npx prisma db push
echo "Database schema applied"

# 6. Seed database
echo "Seeding database with sample data..."
npx prisma db seed
echo "Database seeded (6 apps, 1 founder, sample inquiries)"

echo ""
echo "Setup complete!"
echo ""
echo "  Run:  npm run dev"
echo "  Open: http://localhost:3000"
echo "  DB:   npx prisma studio"
echo ""
echo "  Dashboard login:"
echo "  Email:    founder@darajadigital.com"
echo "  Password: daraja2024"
echo ""
