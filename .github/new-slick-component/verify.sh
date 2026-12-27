#!/usr/bin/env bash
# Checks that a new component is ready for review. Stops at the first problem.
# Usage: .github/new-slick-component/verify.sh <Component>

set -euo pipefail

name=$1
dir=src/components/$name
base=${GITHUB_SHA:-origin/main}
log=$(mktemp)

# The agent's sandbox has no access to it
export STORYBOOK_DISABLE_TELEMETRY=1

fail() {
  echo "FAILED: $1"
  exit 1
}

# Runs a command, showing its output only if it fails.
check() {
  local label=$1
  shift
  if ! "$@" > "$log" 2>&1; then
    tail -n 80 "$log"
    fail "$label"
  fi
  echo "ok: $label"
}

[ "$(git branch --show-current)" = "new-component/$name" ] || fail "The branch has to be called new-component/$name, because that is how the next run knows not to build $name again."

uncommitted=$(git diff --name-only HEAD; git ls-files --others --exclude-standard -- src e2e)
[ -z "$uncommitted" ] || fail "Commit these first, so that what is checked is what gets reviewed:
$uncommitted"

changed=$(git diff --name-only "$base"...HEAD)
unexpected=$(grep -vE "^($dir/|src/index\.ts$|e2e/components\.spec\.ts$)" <<< "$changed" || true)
[ -z "$unexpected" ] || fail "Only $dir, src/index.ts and e2e/components.spec.ts may change. Take these out of your commits:
$unexpected"

shared=$(git diff "$base"...HEAD -- src/index.ts e2e/components.spec.ts)
removed=$(grep -E '^-([^-]|$)' <<< "$shared" || true)
[ -z "$removed" ] || fail "Only add lines to src/index.ts and e2e/components.spec.ts. Put these back:
$removed"

for file in "$name.tsx" "$name.stories.tsx" "$name.test.tsx" "__snapshots__/$name.test.tsx.snap" "*Notes.md" "index.ts"; do
  compgen -G "$dir/$file" > /dev/null || fail "$dir/$file is missing"
done
grep -qF "export { default as $name } from './components/$name';" src/index.ts || fail "src/index.ts does not export $name"
grep -qF "test('$name " e2e/components.spec.ts || fail "e2e/components.spec.ts has no test whose name starts with $name"
echo "ok: files, export and browser test"

check "ESLint" npx eslint "$dir" src/index.ts e2e
check "Stylelint" npm run lint:css
check "types" npm run typecheck

# Jest hides the warnings of passing tests when it notices that an AI agent runs it, unless it is told which reporter to use
check "Jest tests" npm test -- --ci --coverage=false --reporters=default
if grep -qE "console\.(error|warn)" "$log"; then
  grep -E -A 6 "console\.(error|warn)" "$log" | head -n 60
  fail "The tests print these warnings. They usually mean a prop or style is not doing anything."
fi

check "library build" npm run build
check "render from the library build" npm run test:build
check "Storybook build and browser tests" npm run test:e2e -- --retries=1

echo "$name is ready for review."
