# Branch consolidation

Consolidated on 29 November 2026 into `showTime-v1-main`.

| Source branch | Preserved tip |
| --- | --- |
| `agents/fix-launching-error` | `fe5fc1df8f638e894c4bf0a815be0f932680822f` |
| `agents/git-status-command-guide` | `98f64e76af13294e24817dc78771f741d3e40288` |
| `backup-current` | `e49466a9e9e3af10cd907eace2dcd1bc292d3c89` |
| `core/showTime-v1-main` | `c7d5b11989f1807419a631453eedbb5be6021327` |
| `feature/login-system` | `aa768009e674b82506da1adae0f21284621f9b8e` |
| `initial-work` | `b483700be52fb2517cbff63526bfa7ce982afb80` |
| `main` | `98f64e76af13294e24817dc78771f741d3e40288` |
| `migration-reset` | `593b9edfe498eca1ba59f3427bef4e75dcda3593` |

Local-only `admin-dashboard-redesign` tip `a9cfddf4f509ac2a38e676158507c8231b9a84dd` was also merged before local cleanup.

Every listed source tip is an ancestor of the consolidated branch. The original commits remain available through Git history after the source branch names are removed.

Conflicting older snapshots were reconciled against the latest core implementation. Current authentication, RBAC, booking flows, startup helpers, audit logging types, and the coherent EF migration set were retained. Older temporary startup/migration disabling and obsolete schemas were not reintroduced. Non-conflicting repository tooling configuration was retained.

Validation: all source tips are reachable; no conflict markers or old project-name references remain in tracked source; the consolidated solution builds and publishes in Release mode. Runtime database migrations were not executed as part of this repository consolidation.
