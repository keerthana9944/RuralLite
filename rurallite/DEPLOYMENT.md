# Deployment Checklist

Use this checklist before deploying RuralLite.

## Required at startup

- `DATABASE_URL` - MongoDB connection string used by `lib/mongodb.js` and every route that reads or writes data.
- `JWT_SECRET` - Access token signing secret used by `lib/jwtUtils.js` and `middleware.js`.
- `REFRESH_SECRET` - Refresh token signing secret used by `lib/jwtUtils.js`.

## Required for feature routes

- `AWS_ACCESS_KEY_ID` - Required for S3 upload/delete and SES email sending.
- `AWS_SECRET_ACCESS_KEY` - Required for S3 upload/delete and SES email sending.
- `AWS_REGION` - Used by S3 and SES helpers when AWS features are enabled.
- `AWS_BUCKET_NAME` - Required for `lib/aws-s3.js` when file upload/download features are used.
- `SENDGRID_API_KEY` - Required if SendGrid is used for email delivery.
- `SENDGRID_SENDER` - Optional but recommended when SendGrid is used.
- `SES_EMAIL_SENDER` - Required if SES is used for email delivery.
- `EMAIL_PROVIDER` - Optional selector for email provider; use `sendgrid` or `ses` when you want to force one.
- `REDIS_URL` - Optional cache endpoint used by `lib/redis.js`; defaults to local Redis if omitted.
- `PORT` - Optional server port override.

## Deployment validation

Run these before release:

- `npm run check:env`
- `npm run test:ci`
- `npm run build`

## GitHub Actions secrets

The CI workflow at `/.github/workflows/ci.yml` expects these repository secrets:

- `DATABASE_URL`
- `JWT_SECRET`
- `REFRESH_SECRET`

## Notes

- `npm run build` and `npm run start` both run the environment check first via `prebuild` and `prestart`.
- The app still supports development-only fallback JWT secrets, but production deployment must set real secrets.