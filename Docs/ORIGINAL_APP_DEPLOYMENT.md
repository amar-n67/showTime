# Original showTime cloud deployment

This branch deploys the current original ASP.NET application, Razor views, JavaScript and CSS. It does not deploy the ChatGPT Sites demo.

- Original source branch: showTime-v1-main, based on commit 3711c2c.
- Deployment branch: deploy/showtime-original-free.
- Database: separate Neon project showtime-original-copy; the original local database is not a runtime dependency.
- The source database was exported using pg_dump in read-only mode. Restore targets only the new, verified empty Neon database.
- Local connection credentials and docker-compose configuration are removed from the deployment copy. DATABASE_URL must be configured through Render's secret environment variables.
- No original application UI or business-flow files are changed by this deployment preparation.
- Free hosting can sleep when idle. Existing stored images are included; newly uploaded local files are temporary on free hosting.
- Existing copied accounts retain their original password hashes. Email/SMS OTP needs separate delivery configuration; no development OTP exposure or authentication bypass is enabled.
