#!/usr/bin/env bash
# Builds the site and uploads it to S3, then clears the CloudFront cache.
# Usage: BUCKET=my-site-bucket DISTRIBUTION_ID=E123ABC ./deploy/deploy.sh
set -euo pipefail
: "${BUCKET:?set BUCKET to the website S3 bucket name}"
: "${DISTRIBUTION_ID:?set DISTRIBUTION_ID to the CloudFront distribution id}"
cd "$(dirname "$0")/.."

npm run build   # writes the static site to dist/

# Next.js build files have content hashes in their names: cache for a year
aws s3 sync dist/_next "s3://$BUCKET/_next" --delete \
  --cache-control "public, max-age=31536000, immutable"

# Photos, videos, fonts: cache for 30 days (rename a photo if you replace it)
for d in photos Videos fonts Images; do
  [ -d "dist/$d" ] && aws s3 sync "dist/$d" "s3://$BUCKET/$d" --delete \
    --cache-control "public, max-age=2592000"
done

# Pages and everything else: always check for a newer version
aws s3 sync dist "s3://$BUCKET" --delete \
  --exclude "_next/*" --exclude "photos/*" --exclude "Videos/*" --exclude "fonts/*" --exclude "Images/*" \
  --cache-control "public, max-age=0, must-revalidate"

aws cloudfront create-invalidation --distribution-id "$DISTRIBUTION_ID" --paths "/*" >/dev/null
echo "Deployed. CloudFront is refreshing (takes a minute or two)."
