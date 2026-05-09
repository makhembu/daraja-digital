#!/bin/bash
set -e

VERSION="1.0.0"
ZIP_NAME="daraja-digital-boilerplate-v${VERSION}.zip"

echo "📦 Building release ZIP for v${VERSION}..."

# Clean previous builds
rm -f "$ZIP_NAME"

# Create zip excluding dev/generated files
zip -r "$ZIP_NAME" . \
  --exclude "*.git*" \
  --exclude "node_modules/*" \
  --exclude ".next/*" \
  --exclude "prisma/dev.db" \
  --exclude ".env.local" \
  --exclude ".env" \
  --exclude "*.log" \
  --exclude ".DS_Store" \
  --exclude "*.zip"

echo "✅ Created: $ZIP_NAME"
echo "📏 Size: $(du -sh $ZIP_NAME | cut -f1)"
echo ""
echo "Contents:"
echo "  source/          ← Full Next.js project"
echo "  documentation/   ← HTML docs"
echo "  LICENSE.md"
echo "  README.md"
echo "  CHANGELOG.md"
echo "  THIRD_PARTY_LICENSES.md"
echo ""
echo "⚠️  Before submitting:"
echo "  1. Verify no .env.local or dev.db is included"
echo "  2. Test fresh install: unzip, bash scripts/setup.sh"
echo "  3. Check documentation/index.html opens in browser"
