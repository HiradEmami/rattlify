Rattle's compiler, built from Rattle's source
=============================================

This folder holds the compiler of the programming language Rattle and its proof assistant AnTT, for x86-64 Linux.

  rattle        the compiler, as Rattle's ./bootstrap.sh leaves it in build/rattle
  antt          AnTT, as that bootstrap leaves it in build/cargo/release/antt
  RECORD.txt    how, when and from what the two were built, with their SHA-256 sums
  SHA256SUMS    the same sums, for sha256sum --check
  LICENSE       Rattle's licence, the Apache License 2.0
  NOTICE        Rattle's notice
  licenses/     the licence and the notice of every part of Rattle's source, each under the path it has there

They were built from https://github.com/anthropics/rattle at commit
@REVISION@, with nothing changed, by a workflow of
https://github.com/HiradEmami/rattlify, the course Rattlify. RECORD.txt names the run. The build ended as Rattle's own
bootstrap ends: stages 4 and 5 of the compiler are equal, byte for byte.

This is not a release by Anthropic. Anthropic did not make, check or support these files, and they come without any
warranty: see LICENSE. If you can spare the hours, build the compiler yourself, as Rattle's README says.


How to use them
---------------

You need what Rattle's README asks for, apart from the hours of building: x86-64 Linux with AVX2, 16 GiB of memory,
about 10 GB of disk, network access, gcc, and Bazelisk installed as bazel.

These commands start in this folder. They get Rattle's source at the same commit, next to this folder, check the two
programs and put them where the bootstrap would have put them:

  git clone https://github.com/anthropics/rattle ../rattle
  git -C ../rattle checkout @REVISION@
  sha256sum --check SHA256SUMS
  install -D rattle ../rattle/rattle/build/rattle
  install -D antt ../rattle/rattle/build/cargo/release/antt

Then go on as if you had built the compiler. This is the first command of Rattle's README. It proves a small program,
runs it, and prints hello:

  cd ../rattle/rattle
  echo hello | bazel run //tests/programs/cat

The first build takes a while, about ten minutes on four cores, because Bazel builds its own AnTT and checks Rattle's
logic and standard library.

The compiler belongs to that one commit. Rattle is still changing, and with another commit of its source it may not
work.
