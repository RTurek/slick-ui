#!/usr/bin/env bash
# Checks that a new component is ready for review. Stops at the first problem.
# Usage: .github/daily-slick-component/verify.sh <Component>

set -euo pipefail

name=$1
dir=src/components/$name
base=${GITHUB_SHA:-origin/main}
log=$(mktemp)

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

uncommitted=$(git diff --name-only HEAD; git ls-files --others --exclude-standard -- src)
[ -z "$uncommitted" ] || fail "Commit these first, so that what is checked is what gets reviewed:
$uncommitted"

unexpected=$(git diff --name-only "$base" HEAD | grep -vE "^($dir/|src/index\.[jt]s$)" || true)
[ -z "$unexpected" ] || fail "Only $dir and src/index may change. Take these out of your commits:
$unexpected"

for file in "$name.[jt]sx" "$name.stories.[jt]sx" "$name.test.[jt]sx" "__snapshots__/$name.test.[jt]sx.snap" "*Notes.md" "index.[jt]s"; do
  compgen -G "$dir/$file" > /dev/null || fail "$dir/$file is missing"
done
grep -q "export { default as $name } from './components/$name';" src/index.[jt]s || fail "src/index does not export $name"
for assertion in toMatchSnapshot toHaveNoViolations composeStories; do
  grep -q "$assertion" "$dir/$name.test".[jt]sx || fail "The $name tests do not use $assertion"
done
echo "ok: files, export and test types"

check "ESLint" npx eslint --ext .js,.jsx,.ts,.tsx "$dir" src/index.[jt]s
check "Stylelint" npm run lint:css
check "typecheck, if there is one" npm run typecheck --if-present

check "$name tests" env TZ=UTC npx jest --ci --runInBand --coverage=false "$dir/"
if grep -qE "console\.(error|warn)" "$log"; then
  grep -E -A 6 "console\.(error|warn)" "$log" | head -n 60
  fail "The $name tests print these warnings. They usually mean a prop or style is not doing anything."
fi
check "all tests" npm test -- --ci --coverage=false

# webpack 4 needs this on Node 17 and later.
export NODE_OPTIONS="${NODE_OPTIONS:-} --openssl-legacy-provider"
check "library build" npm run build
check "Storybook build" npm run build-storybook

echo "$name is ready for review."
