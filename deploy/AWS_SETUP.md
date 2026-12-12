# Hosting Aravali Farm on AWS (S3 + CloudFront)

One-time setup in the AWS console. Afterwards every release is one command:
`BUCKET=<bucket> DISTRIBUTION_ID=<id> ./deploy/deploy.sh`

## 1. Website bucket (private)
1. S3 → **Create bucket**, e.g. `aravalifarm-site`, region **Asia Pacific (Mumbai) ap-south-1**.
2. Keep **Block all public access ON**. Visitors reach it only through CloudFront.

## 2. CloudFront function (clean URLs)
1. CloudFront → **Functions** → **Create function**, name `clean-urls`, runtime `cloudfront-js-2.0`.
2. Paste `deploy/cloudfront-function.js`, **Save**, then **Publish**.

## 3. CloudFront distribution
1. CloudFront → **Create distribution**.
2. **Origin**: pick the website bucket. **Origin access**: *Origin access control settings* → create a new OAC.
3. **Viewer protocol policy**: Redirect HTTP to HTTPS. **HTTP versions**: HTTP/2 and HTTP/3.
4. **Cache policy**: `CachingOptimized` (uses the Cache-Control headers the deploy script sets; compression on).
5. **Function associations** → Viewer request → CloudFront Functions → `clean-urls`.
6. **Default root object**: `index.html`.
7. **Price class**: "Use North America, Europe, Asia, Middle East and Africa" (includes India).
8. Create it, then click **Copy policy** in the banner and paste it into the bucket's
   **Permissions → Bucket policy**. This lets only CloudFront read the bucket.
9. **Error pages**: add a custom error response for 403 and 404 → `/404.html`, response code 404.

## 4. Your domain (aravalifarm.com)
1. **Certificate Manager**, region **us-east-1 (N. Virginia)** (CloudFront requires it):
   request a public certificate for `aravalifarm.com` and `www.aravalifarm.com`, validate by DNS.
2. In the distribution: **Alternate domain names** = both names; pick the certificate.
3. At your DNS provider (or Route 53), point both names at the distribution's `xxxx.cloudfront.net`
   (Route 53: Alias A/AAAA records; elsewhere: CNAME for www, and ALIAS/ANAME for the bare domain).

## 5. Deploy
Install and log in to the AWS CLI on this Mac (`aws configure`) with a user that can write to
the bucket and create invalidations, then run the deploy command above.

## Photos
- Originals stay in the private `aravali` bucket. Once the site is live, remove the public
  `GetObject` statement from that bucket's policy.
- New or changed photos: add the name to `lib/photoKeys.mjs`, upload the original to the
  `aravali` bucket, run `npm run photos`, then deploy.
