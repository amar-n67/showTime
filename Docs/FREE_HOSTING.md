# Deploy the original showTime application

Status: deployment prepared; a hosting account and separate cloud database must be connected before a public URL can be created.

## Runtime

- Deploy the repository Dockerfile as a Render Free web service, using render.yaml.
- The app honors the platform PORT environment variable (local fallback: 9090).
- Health endpoint: /health. Startup must finish before this responds.
- Store DATABASE_URL in the hosting secret settings. The image excludes local appsettings.json and appsettings.Development.json so it cannot inherit the original local database credentials.
- Keep ASPNETCORE_ENVIRONMENT=Production and Otp__ExposeDevOtp=false.

## Preserve the original database

1. Create a new, empty PostgreSQL database in a separate cloud project (for example, Neon Free).
2. Export the source database with pg_dump using a consistent read-only snapshot. Store the archive outside the repository with restricted file permissions.
3. Restore that archive into the new database with pg_restore --no-owner --no-acl --exit-on-error. Never restore into the source database. Confirm the target host and database identity before restoring.
4. Set only the new database connection as the cloud service DATABASE_URL. Startup migrations and setup SQL must run only against this copy.
5. Verify schema and record counts on the copy, then test login, show browsing, seat selection, and booking against the copy. Cloud bookings will be separate from local bookings.

No database export or restore has been executed as part of preparing these files.

## Availability and integrations

- Render Free can sleep after inactivity; the next visitor waits for it to start. Free hosting does not provide a guaranteed always-on service.
- Render Free Postgres expires after 30 days; the blueprint deliberately does not create that database.
- Free web-service filesystems are temporary. New uploaded profile images need separate persistent object storage for durable uploads; files in the deployed image remain available.
- Email and SMS OTP require real delivery credentials. Render Free restricts outbound SMTP ports, so the existing SMTP implementation needs an HTTPS email provider integration or a host allowing SMTP before email OTP can work there. Never enable development OTP exposure on a public deployment.
- Payment provider callbacks, if configured, must use the final public HTTPS hostname.
- Repository commits must be available to the connected hosting account before deployment. No push has been performed by this preparation.

## Release checks

- dotnet publish -c Release
- node --test tests/showtime-theme.test.cjs tests/showtime-assistant.test.cjs
- Build the Docker image using an available Docker daemon.
- GET the deployed /health endpoint and verify the public URL on desktop and phone.
- Confirm the deployed environment references the copy database and never the original.
