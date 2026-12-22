# B2B Portal local demo credentials

Recorded: 2026-11-17 (Asia/Dubai). For the isolated local demo only.

The owner reports running the local setup helper and entering these passwords. Successful runtime output has not been independently rechecked after that run. These accounts belong to the disposable local store selected by the helper; they do not configure a hosted environment.

| Role | Email | Password |
| --- | --- | --- |
| Internal Admin | internal-admin@demo.example.test | `A84qkcoQiJwBdDTEohoEf9MPHQdtHkCpAa1!` |
| Sales Staff | sales-staff@demo.example.test | `BHihYGBDRoUkQd7m3dUsLb2ta1Ej8NyuAa1!` |
| Customer Admin | customer-admin@demo.example.test | `1lERfJcGithTlSWyG7Ksmp7ZLerPILdmAa1!` |
| Customer User | customer-user@demo.example.test | `NqjFYErRz6h-reQUbZjahiAOfufrFieGAa1!` |

## Local endpoints

- Web login: http://127.0.0.1:5174/login
- API: http://127.0.0.1:3100
- Web proxy target: http://127.0.0.1:3100
- Store: the unique JSON_DATA_DIR printed by the helper. Preserve that path when restarting; another helper run creates a new disposable store.

## Setup reference

```powershell
& 'C:\Users\mhaby\.codex\visualizations\2026\10\31\01a191f9-a2ea-7ed0-978a-cc2fc6c437be\Start-Local-Demo-20261117.ps1'
```

Checkout: `C:\Users\mhaby\.codex\worktrees\2e69\b2b-portal-local-demo-20261117`.

Customer Admin and Customer User belong to Demo Company 1. Sales Staff has the seeded Company 1 assignment; existing role permissions apply. Internal Admin has the normal internal role.

If the dedicated store is reset, its logins return to disabled and require explicit demo-account provisioning again. Update this record when rotating these local demo passwords.

## Restore logins after a store reset

1. Stop the local API and every process writing to this store. Use the API PID printed by the setup helper to identify the correct process. Do not reset or seed the store again to restore logins.
2. Open a normal PowerShell window outside Codex. Use the **existing** `JSON_DATA_DIR` printed by the original setup, not a new directory. The reset store must still have its `.b2b-demo` ownership marker.
3. Run the following operator commands. For recovery, leave `$selection = 'all'` and paste the four passwords from the table above when prompted. Password input is masked.

```powershell
Set-Location 'C:\Users\mhaby\.codex\worktrees\2e69\b2b-portal-local-demo-20261117'
$dataDirectory = (Resolve-Path -LiteralPath (Read-Host 'Existing JSON_DATA_DIR from the setup output')).Path
$target = Split-Path -Leaf $dataDirectory
$selection = 'all'

$env:NODE_ENV = 'development'
$env:DATABASE_URL = ''
$env:JSON_DATA_DIR = $dataDirectory
$env:DEMO_ACCOUNTS_ENABLED = 'true'
$env:DEMO_DEPLOYMENT = 'dedicated-demo'
$env:DEMO_ACCOUNTS_TARGET = $target

$accountVariables = [ordered]@{
  'internal-admin' = 'DEMO_INTERNAL_ADMIN_PASSWORD'
  'sales-staff' = 'DEMO_SALES_STAFF_PASSWORD'
  'customer-admin' = 'DEMO_CUSTOMER_ADMIN_PASSWORD'
  'customer-user' = 'DEMO_CUSTOMER_USER_PASSWORD'
}
if ($selection -ne 'all' -and !$accountVariables.Contains($selection)) {
  throw 'Unknown account selection.'
}
try {
  foreach ($account in $accountVariables.Keys) {
    if ($selection -ne 'all' -and $selection -ne $account) { continue }
    $secure = Read-Host ('Password for ' + $account) -AsSecureString
    $pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
    try {
      [Environment]::SetEnvironmentVariable(
        $accountVariables[$account],
        [Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer),
        'Process'
      )
    } finally {
      [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer)
      $secure.Dispose()
    }
  }
  node apps/api/dist/demo-accounts.js --provider json --directory $dataDirectory --confirm-target $target --offline --account $selection
  if ($LASTEXITCODE -ne 0) { throw 'Provisioning failed. Inspect the target before retrying.' }
} finally {
  foreach ($variable in $accountVariables.Values) {
    [Environment]::SetEnvironmentVariable($variable, $null, 'Process')
  }
}
```

4. Continue only after the command reports `demo.accounts_completed` with exit code 0. If it refuses the target, check the exact path, marker and offline state. Do not remove locks, edit markers or disable safety checks to force it through.
5. Restart the local API with the **same store and demo flags**. The original helper's signing key was held only in the API process, so the following creates a fresh local signing key without displaying or saving it. This invalidates prior access tokens; sign in again. In the same PowerShell window used above:

```powershell
$bytes = New-Object byte[] 32
$random = [Security.Cryptography.RandomNumberGenerator]::Create()
try { $random.GetBytes($bytes) } finally { $random.Dispose() }
$key = [Convert]::ToBase64String($bytes).TrimEnd('=').Replace('+','-').Replace('/','_')
$env:AUTH_JWT_ISSUER = 'b2b-local-demo'
$env:AUTH_JWT_AUDIENCE = 'b2b-local-web'
$env:AUTH_JWT_ACTIVE_KID = 'local'
$env:AUTH_JWT_KEYS = '{"local":"' + $key + '"}'
$env:AUTH_ACCESS_TTL_SECONDS = '900'
$env:AUTH_REFRESH_TTL_SECONDS = '604800'
[Array]::Clear($bytes, 0, $bytes.Length)
$key = $null
$env:API_HOST = '127.0.0.1'
$env:API_PORT = '3100'
$env:ERP_BASE_URL = ''
$env:STORAGE_STARTUP_TIMEOUT_MS = '5000'
try { node apps/api/dist/index.js }
finally { [Environment]::SetEnvironmentVariable('AUTH_JWT_KEYS', $null, 'Process') }
```

Leave that terminal running. This restores the original login-only setup; ERP-dependent health/features remain unconfigured. It does not reset business data or invent a submission minimum.

6. If Web is still running, reuse it. Otherwise open another PowerShell window and run:

```powershell
Set-Location 'C:\Users\mhaby\.codex\worktrees\2e69\b2b-portal-local-demo-20261117'
$env:PORTAL_API_PROXY_TARGET = 'http://127.0.0.1:3100'
npm run preview --workspace=@b2b-portal/web -- --port 5174 --strictPort
```

7. Open <http://127.0.0.1:5174/login>, sign out of any old browser session, and verify a fresh login for each restored account. Reusing the recorded passwords requires no change to the credential table. Record the exact store path here for future restarts.

Rerunning `Start-Local-Demo-20261117.ps1` creates a different fresh store. Use the steps above when restoring access to the existing reset store.

## Rotate a local demo password

1. Stop the API/writers and use the same existing store.
2. Run the operator block above, changing `$selection` from `all` to exactly one of `internal-admin`, `sales-staff`, `customer-admin`, or `customer-user`.
3. At its masked prompt, supply a new distinct generated password. The policy requires at least eight characters, including uppercase, number and symbol, with a maximum of 1024 UTF-8 bytes. Other accounts are not reprovisioned.
4. After successful provisioning, restart the API as above and verify the new password at the local login page. The changed credential invalidates that account's old sessions; the fresh signing key in the restart example also invalidates older access tokens for all accounts.
5. Replace only that account's password in the table above and add its rotation date. Keep the other account entries and store identity unchanged. If the command fails, keep the recorded value unchanged until the store's actual state is confirmed.


## When the store resets

An explicit demo `reset` command replaces the confirmed dedicated store's data with the original synthetic snapshot. It disables demo logins, clears owned disposable demo state and requires the account provisioning steps above before those accounts can sign in again. Reset is an operator action, never an API startup hook. Do not use it to troubleshoot a login or environment problem unless discarding the store's edits is intended.

| Situation | What happens | What to do |
| --- | --- | --- |
| Someone explicitly runs the demo reset command for this target | The same store is restored to its initial synthetic data; demo logins become disabled. | Follow **Restore logins after a store reset** above. Previous business edits are not restored by reprovisioning accounts. |
| API, Web or computer restarts; browser closes; user signs out | Persisted store data and password hashes remain unchanged. | Restart with the same `JSON_DATA_DIR` and required demo/session settings. Sign in normally. |
| Application rebuild or source update | Rebuilding/updating source does not itself reset the data. | Keep the existing store path and follow any separately documented migration/configuration requirements. |
| A demo password is rotated | Only the selected account's credential is updated; this is not a store reset. | Use its new password and update its entry and rotation date in this record. |
| `Start-Local-Demo-20261117.ps1` is run again | The helper creates and uses a different fresh store; the previous store remains unchanged. | Record the newly printed `JSON_DATA_DIR`. To resume the previous data, stop its writers and restart the API against the previous store with matching demo flags. |
| `JSON_DATA_DIR` points to a different directory | The API reads a different store. It may look empty or report unavailable if that directory is unseeded. | Check the configured absolute path before resetting or provisioning anything. Restore the intended path to use the previous data. |
| The store folder/files are deleted, moved or become unreadable/corrupt | The old data is unavailable. The API does not automatically seed or reset it. | Restore the original folder/access or a known backup. If the data is lost and a new demo is acceptable, explicitly create a new disposable store and provision accounts; this does not recover prior edits. |
| Demo/session configuration is missing after restart | Login can be denied or unavailable even though the store has not reset. | Check the matching demo opt-in/target flags and private signing configuration using the restart instructions above. Do not reset the store to fix configuration. |

### Quick check when data or login appears to have changed

1. Compare the API's configured `JSON_DATA_DIR` with the exact path printed by the setup helper for the store you intended to use. A new helper run prints a different path.
2. Confirm that directory still exists and that you started the intended local API. Do not assume a failed login proves a reset occurred.
3. Check whether an explicit reset was performed. If it was, use the recovery steps above; if not, check the path, file availability and demo/session configuration first.
4. Preserve the existing store while investigating. Account reprovisioning restores credentials after a reset; it cannot restore discarded business edits. Never blindly remove ownership markers, locks or recovery backups.

Keep the store folder and reuse its exact path to retain its data and demo credentials across normal restarts. No automatic scheduled reset is configured by the local setup helper.
