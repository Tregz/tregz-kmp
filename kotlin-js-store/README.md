# kotlin-js-store — Kotlin/JS Dependency Lockfile

This folder holds `yarn.lock`, the lockfile for the npm packages used by every Kotlin/JS target in the repository (`quiz`, `tremenz`, `robbins`, `design`, `polyglot`, and others). The Kotlin Gradle plugin creates and manages it.

It is committed on purpose, like any lockfile: every machine and every CI run then resolves the same versions of webpack, Karma, Mocha and the other JS tools, as well as the npm dependencies the modules declare.

---

## Rules

- **Never edit `yarn.lock` by hand.** It is generated.
- **Never delete it or add it to `.gitignore`.** Without it, builds would resolve whatever npm versions are newest that day.
- **After changing an npm dependency** (or upgrading Kotlin, which changes the JS tool versions), refresh the lockfile and commit it with the change:

  ```bash
  ./gradlew kotlinUpgradeYarnLock
  ```

  If a JS build fails because `yarn.lock` no longer matches the declared dependencies, this is the fix.
