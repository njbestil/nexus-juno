# Persistent local B2B demo

Web: http://127.0.0.1:5208/

Runtime source: D:\Developer\Projects\b2b-portal. Session restoration is merged in main at ba75791. Local launcher/database files remain in the persistent-main-demo checkout. Start-Demo.ps1 rebuilds the API from the runtime source before launching it, preventing stale compiled API code after a pull or merge. Existing source edits are preserved; demo data is never reseeded on startup.

From PowerShell, run Start-Demo.ps1 in this directory. Docker Desktop must be running. Use Stop-Demo.ps1 to stop the web, API, Mock ERP and database without deleting data. Run Start-Demo.ps1 again after a Windows restart. Database restart policy is unless-stopped; the web/API launcher is manual.

The persistent Docker volume is b2b-persistent-demo_postgres_data. Never remove this volume or run docker compose down --volumes for this project if you want to keep your data. Startup does not reseed or reset accounts. Preserve postgres-password and jwt-key in this directory. initial-backup.dump is the one-time copy of the previous temporary demo, not a continuously updated backup.

## Demo accounts

All six accounts initially use the exact password below, including one leading and one trailing space:

```text
 TemporarySynthetic123! 
```

| Email | Role | Company |
| --- | --- | --- |
| password0@example.test | Internal Admin | Staff |
| password1@example.test | Sales Staff | Staff; primary assignment to Company 1 |
| password2@example.test | Customer Admin | Demo Company 1 |
| password3@example.test | Customer User | Demo Company 1 |
| password4@example.test | Customer Admin | Demo Company 2 |
| password5@example.test | Customer User | Demo Company 2 |

Password changes, account changes and portal PostgreSQL records survive restarts. These local demo credentials remain valid until changed, deactivated or the database is explicitly reset. They are not production credentials.

## Services and limits

- Web: 127.0.0.1:5208; API: 127.0.0.1:3218; Mock ERP: 127.0.0.1:3219; PostgreSQL: 127.0.0.1:55475. All bindings are loopback only.
- Startup verifies PostgreSQL is the selected API storage provider. stdout.log and stderr.log contain local runtime logs.
- Mock ERP is the repository's in-memory simulator. Its external-system order state resets when it restarts; portal database records remain stored. This is not a fully persistent ERP deployment.
- The initial data was copied from the existing temporary PostgreSQL demo, preserving its users and portal records. The original environment was left intact.
- Build and six role logins were verified. A database/container and app stop/start verified unchanged persisted records and working logins. These checks are engineering evidence, not human UAT acceptance.
