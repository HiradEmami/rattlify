#!/bin/bash
# Rattle's bootstrap starts every compiler through $RUN_UNDER, and stages.sh makes that this script.
#
#   - Only so many compilers run at a time as stages.sh has put tokens into the pipe on descriptor 9.
#     The bootstrap starts one for each of the compiler's 209 crates at once. That fits in the 32 GiB of
#     memory that Rattle's README asks for, and not in the 16 GB of a runner.
#   - It notes how long each step took and how much memory it used, in build/resume/steps.log.
#   - A step that an earlier job has finished is not run again. So a stage that takes longer than the six
#     hours of one job goes on in the next job. A step counts as finished only if the same compiler has
#     ended well with the same arguments.
#
# It changes nothing in what a compiler is given, and nothing in what it writes.

set -euo pipefail

resume=${RESUME:?has to name the folder build/resume}
{ : >&9; } 2> /dev/null || { echo "run-under.sh: only stages.sh starts it, which opens descriptor 9" >&2; exit 2; }

compiler=$1 step=$2 output=
for ((i = 3; i < $#; i++)); do
  if [ "${!i}" = --output ]; then
    next=$((i + 1))
    output=${!next}
  fi
done
[ "$output" ] || { echo "run-under.sh: this step has no --output: $*" >&2; exit 2; }

# build/stage2/core.object is noted as stage2_core.object.
name=$(realpath --canonicalize-missing --relative-to="$resume/.." "$output" | tr / _)
finished=$resume/done/$name
same=$({ sha256sum < "$compiler"; printf '%s\0' "$@"; } | sha256sum | cut -d ' ' -f 1)

# These four steps make one file each from files that don't change. The others are short, and run every time.
case $step in
  object | interface | codegen-interface | bodies) kept=yes ;;
  *) kept= ;;
esac
if [ "$kept" ] && [ -f "$output" ] && [ ! -L "$output" ] && [ "$(cat "$finished" 2> /dev/null)" = "$same" ]; then
  exit 0
fi
rm -f "$finished"

# Waits for a token, and gives it back at the end.
read -r -n 1 -u 9 token
trap 'printf %s "$token" >&9' EXIT

status=0 started=$SECONDS
if [ -x /usr/bin/time ]; then
  /usr/bin/time --format='%e s, %M KiB' --output="$resume/times/$name" "$@" 9>&- || status=$?
  took=$(tail -n 1 "$resume/times/$name")
else
  "$@" 9>&- || status=$?
  took="$((SECONDS - started)) s"
fi
echo "$(date -u +%FT%TZ) $name: $took, returned $status" >> "$resume/steps.log"

if [ "$status" = 0 ] && [ "$kept" ]; then
  echo "$same" > "$finished.new"
  mv "$finished.new" "$finished"
fi
exit "$status"
