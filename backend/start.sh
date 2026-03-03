#!/bin/sh
# Wait for database to be ready
echo "Waiting for database at db:3306..."
while ! nc -z db 3306; do
  sleep 1
done
echo "Database is up!"

# Push schema to database
echo "Pushing database schema..."
npx prisma db push

# Seed database
echo "Seeding database..."
npx prisma db seed

# Start application
echo "Starting application..."
npm run start
