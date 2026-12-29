#!/bin/bash
# Builds Rattle's compiler as rattle/bootstrap.sh does, in a way that can stop and go on.
#
# bootstrap.sh empties its stages when it starts, so it can't go on in a second job, and no job on GitHub
# may take longer than six hours. This script calls the same functions of rattle/bootstrap/steps.sh in the
# same order with the same arguments, and it ends with the same comparison of stages 4 and 5. It differs
# from bootstrap.sh in three things:
#
#   - It keeps what an earlier job has built. Each part below is marked when it is done, and a part that
#     is marked is not run again.
#   - Stage 1 goes on by itself from its WORK folder, as Rattle's reference/stage0/README.md says.
#   - It gives the bootstrap a $RUN_UNDER, which is run-under.sh.
#
# RATTLE_HOME has to be a clone of https://github.com/anthropics/rattle. This script is written for the
# bootstrap.sh and steps.sh of one commit, and refuses any other.

set -euo pipefail

here=$(dirname "$(realpath "$0")")
cd "${RATTLE_HOME:?has to name the clone of anthropics/rattle}/rattle"

sha256sum --check --quiet << 'END' || { echo "stages.sh: Rattle's bootstrap has changed. Compare this script with bootstrap.sh again." >&2; exit 2; }
82bbbe8df00de2a233756fd8ff82f5ec02373d0a414b0c2dbfbabb9efe449046  bootstrap.sh
ffd8228d6c60a5ce878bd5f1def279b7d68f07f0bb25121321d05d70961c1917  bootstrap/steps.sh
END

source bootstrap/steps.sh

export RESUME=$PWD/build/resume
mkdir -p build/stage{1..5} "$RESUME"/{parts,done,times}

# As many tokens as compilers may run at a time. run-under.sh takes one for each compiler.
tokens=$(mktemp --dry-run)
mkfifo "$tokens"
exec 9<> "$tokens"
rm "$tokens"
for ((slot = 0; slot < ${SLOTS:=$(nproc)}; slot++)); do printf x >&9; done
RUN_UNDER=$here/run-under.sh

# once NAME COMMAND...: runs a part of the build, unless an earlier job has finished it.
once() {
  local part=$1
  shift
  if [ -e "$RESUME/parts/$part" ]; then
    echo "  $part: an earlier job has done it"
    return
  fi
  echo "  $part: starts at $(date -u +%T)"
  "$@"
  date -u +%FT%TZ > "$RESUME/parts/$part"
}

# From here on, this is bootstrap.sh.

# antt trusts its cache, and two builds that share one overwrite each other's modules.
export ANTT_CACHE_DIR=$PWD/build/stage1/antt-cache

echo "Stage 0"
once antt build_antt
once sources generate_sources
once mounts bootstrap/mounts/generate.sh

echo "Stage 1"
once stage1 compile_with_antt build/stage1/bootstrap

echo "Stage 2"
once stage2 compile_with_prover build/stage1/bootstrap build/stage2
once image build_image
once link2 link build/stage1/bootstrap build/stage2 rattle --image $image

echo "Stage 3"
once stage3 optimize build/stage2/rattle build/stage3
once link3 link build/stage2/rattle build/stage3 rattle --image $image

for stage in 4 5; do
  echo "Stage $stage"
  once stage$stage optimize build/stage$((stage - 1))/rattle build/stage$stage -O3 --profile compiler/cli/rattle/profile.txt
  once link$stage link build/stage$((stage - 1))/rattle build/stage$stage rattle --image $image
done

diff --recursive --brief build/stage4 build/stage5
install build/stage5/rattle build/rattle
echo "Stages 4 and 5 are equal. The compiler is build/rattle, and no theorem covers it."
sha256sum build/rattle
