# SonarQube Scan Commands

<!-- Configure per-project SonarQube keys and commands. Never commit real tokens; pass $SONAR_TOKEN via env. -->

- **Host**: `http://localhost:9000` (or your CI/team SonarQube URL)
- **Auth**: `export SONAR_TOKEN=...` (never hardcode tokens in committed files)

## Example Commands

### Maven (Java)
```bash
mvn clean verify org.sonarsource.scanner.maven:sonar-maven-plugin:sonar \
  -Dsonar.projectKey=<project-key> \
  -Dsonar.projectName='<project-name>' \
  -Dsonar.host.url="${SONAR_HOST_URL:-http://localhost:9000}" \
  -Dsonar.token="$SONAR_TOKEN"
```

### Node / TypeScript / Python (sonar-scanner)
```bash
sonar-scanner \
  -Dsonar.projectKey=<project-key> \
  -Dsonar.host.url="${SONAR_HOST_URL:-http://localhost:9000}" \
  -Dsonar.token="$SONAR_TOKEN"
```
