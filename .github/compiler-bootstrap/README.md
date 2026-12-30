# Building Rattle's compiler on GitHub

The workflow [`compiler.yml`](../workflows/compiler.yml) builds Rattle's compiler from the source of
<https://github.com/anthropics/rattle>, at the commit that the course is about. It downloads that source, the Rust
toolchain that the source names and the crates of its lock file, and no compiler that somebody else built.

It starts by hand: Actions, "Build the compiler", "Run workflow". The build that the course's records are about ran
on 29 December 2026 and took 6 hours and 25 minutes, in three parts. Its record is
[verification/compiler/RECORD.txt](../../verification/compiler/RECORD.txt).

## Why it is not simply `./bootstrap.sh`

[Rattle's README](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/README.md#building-from-source)
gives two commands, and asks for 12 cores, 32 GiB of memory and four to six hours. A runner that GitHub lends to a
public repository has 4 cores and 16 GB, and none of its jobs may take longer than six hours. `bootstrap.sh` empties
its stages when it starts, so it can't go on in a second job.

So the build runs in parts, one job after another. Each job restores what the jobs before it built, builds on for
five hours at most and saves the result.

## What is the same, and what is not

[`stages.sh`](stages.sh) calls the same functions of Rattle's `bootstrap/steps.sh` as `bootstrap.sh` does, in the same
order and with the same arguments. It ends like `bootstrap.sh`: stages 4 and 5 have to be equal, byte for byte, or
there is no compiler. It refuses to run with any other `bootstrap.sh` or `steps.sh` than the ones it was written for.

Three things differ, and none of them changes what a compiler is given or what it writes:

- **A part that is done stays done.** `stages.sh` marks each part of a stage when it has ended well, and a later job
  doesn't run it again. Stage 1 needs no mark: Rattle's own script for it goes on from its work folder.
- **Four compilers at a time.** From stage 2 on, the bootstrap starts a compiler for each of the 209 crates at once.
  Rattle's scripts run every compiler through a command of your choice, `$RUN_UNDER`, and
  [`run-under.sh`](run-under.sh) is that command here. It lets only as many compilers run as the runner has cores.
- **A step that is done stays done, too.** `run-under.sh` notes each step of a compiler that has ended well. A later
  job skips it if the same compiler would get the same arguments again.

The runner also gets up to 24 GB of swap, since one step of stage 1 takes 17 GB of memory.

## What comes out

The last job saves the artifact `rattle-compiler`: the compiler `rattle`, `antt`, and `RECORD.txt` with the commit,
the SHA-256 sums of the compiler and of stages 4 and 5, the tools and the machine of every part, and the time and
memory of every step. GitHub keeps that artifact and the logs of the run for 90 days. What stays after that is the
page of the run with its jobs and their times, `RECORD.txt` in this repository, and the release.

The workflow [`package-compiler.yml`](../workflows/package-compiler.yml) makes the file that people download from
that artifact: the two programs, `RECORD.txt`, and the licence and notice of every part of Rattle's source. It tries
the file as a reader would, and saves it as the artifact `compiler-release`. A release is made by hand from that, with
the words of [`../compiler-release/NOTES.md`](../compiler-release/NOTES.md).

The workflow [`samples.yml`](../workflows/samples.yml) fetches that file from the release that `COMPILER_RELEASE`
names, compares the compiler with `verification/compiler/RECORD.txt`, and checks the course's samples with it. A
release has no end date, so the 90 days don't matter to that workflow.

For another commit of Rattle, build the compiler again, pack it, publish the pack as a release, name that release in
`COMPILER_RELEASE`, and commit the new `RECORD.txt` as `verification/compiler/RECORD.txt`. Then run "Check the
samples" by hand and commit the records that it gives.
