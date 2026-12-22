#!/usr/bin/env bash
set -euo pipefail

# Download public scanner and vulnerability data; package matching stays local.
work_dir=$(mktemp -d)
trap 'rm -rf "$work_dir"' EXIT
curl --fail --silent --show-error --location --retry 2 \
  https://github.com/aquasecurity/trivy/releases/download/v0.77.0/trivy_0.77.0_Linux-64bit.tar.gz \
  --output "$work_dir/trivy.tar.gz"
(
  cd "$work_dir"
  echo 'c9504e6ff8184b91e8e7266c84ad8538f76347f1e5488e07cb083855883cd9a6  trivy.tar.gz' | sha256sum --check
  tar -xzf trivy.tar.gz trivy
)
"$work_dir/trivy" fs --scanners vuln --offline-scan --include-dev-deps \
  --disable-telemetry --skip-version-check --no-progress --ignorefile '' \
  --skip-dirs node_modules --skip-dirs vendor --skip-dirs .git \
  --format json --output "$work_dir/results.json" .
python3 - "$work_dir/results.json" <<'PY'
import json
import pathlib
import sys

report = json.loads(pathlib.Path(sys.argv[1]).read_text())
expected = {
    str(path) for pattern in ('composer.lock', 'package-lock.json', '.quality/package-lock.json', 'pilot/package-lock.json', 'bun.lock')
    for path in pathlib.Path('.').glob(pattern)
}
if not expected:
    raise SystemExit('No supported dependency lockfile found.')
results = report.get('Results', [])
covered = {str(pathlib.PurePosixPath(result['Target'])) for result in results}
missing = expected - covered
if missing:
    raise SystemExit('Dependency analysis incomplete: ' + ', '.join(sorted(missing)))
findings = [
    (result['Target'], vulnerability)
    for result in results
    for vulnerability in result.get('Vulnerabilities') or []
    if vulnerability.get('Severity') in ('HIGH', 'CRITICAL')
]
for target, vulnerability in findings:
    print(json.dumps({
        'lockfile': target,
        'package': vulnerability['PkgName'],
        'version': vulnerability['InstalledVersion'],
        'advisory': vulnerability['VulnerabilityID'],
        'severity': vulnerability['Severity'],
    }))
print(f'Analyzed {len(expected)} lockfiles; {len(findings)} high/critical findings.')
raise SystemExit(1 if findings else 0)
PY
