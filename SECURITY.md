# Security policy

## Supported versions

| Project line | Maintenance |
| --- | --- |
| `main` and `angular-22` | Current development and security fixes |
| `angular-21` | Supported for security fixes |
| `angular-8` through `angular-20` and `master` | End-of-life migration checkpoints with one-time verification only |

Use the [Angular compatibility table](https://angular.dev/reference/versions) and [migration guide](MIGRATION.md) to move to a maintained version. Reproducing an old build may require an unsupported Node runtime. Isolate these builds from credentials, production systems and public traffic.

## Report a vulnerability

Use [GitHub private vulnerability reporting](https://github.com/nosshar/ngx-mat-select-table/security/advisories/new) if it is enabled. If the form is unavailable, open an issue asking the maintainer for a private contact channel. Keep vulnerability details out of the public issue.

Privately include the affected branch or tag, Angular and Node versions, expected and observed behavior, impact and a minimal reproduction with synthetic data. Remove tokens, personal information and application secrets from logs.

## Interpreting dependency findings

The demo workspace includes build and test tools. The packaged library has its own dependencies and relies on the application's Angular, Material, CDK and RxJS versions. Audit the consuming application with its own lockfile as well. [AUDIT.md](AUDIT.md) records the findings for this branch at the time of review.
