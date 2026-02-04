#!/bin/bash

# Script to set up PostgreSQL database for Food Mela 2026

echo "Setting up PostgreSQL database..."

# Create database
createdb foodmela2026
echo "✓ Database 'foodmela2026' created"

# Create user
createuser foodmela -P
echo "✓ User 'foodmela' created (password: foodmela)"

# Grant privileges
psql foodmela2026 -c "GRANT ALL PRIVILEGES ON DATABASE foodmela2026 TO foodmela;"
echo "✓ Privileges granted"

# Connect as foodmela user and create schema
psql -U foodmela -d foodmela2026 -c "CREATE SCHEMA IF NOT EXISTS public;"

echo "✓ Database setup complete!"
echo ""
echo "Connection string: postgresql://foodmela:foodmela@localhost/foodmela2026"
