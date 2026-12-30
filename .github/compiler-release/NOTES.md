Rattle's compiler and AnTT for x86-64 Linux, built from Anthropic's source with nothing changed, so that you can follow [Rattlify](https://github.com/HiradEmami/rattlify) without the build of four to six hours.

**This is not a release by Anthropic.** Anthropic did not make, check or support these files. They are the compiler that the code of the course was checked with, built by a workflow of this repository.

## What it is

- **Source:** <https://github.com/anthropics/rattle> at commit `3237c1496bb7566637d2bacf51c67d8c984d4e56`, the commit that the course is about.
- **Build:** the steps of Rattle's own `bootstrap.sh`, on GitHub's runners, in [this run](https://github.com/HiradEmami/rattlify/actions/runs/52426530934). It ended as Rattle's bootstrap has to end: stages 4 and 5 of the compiler are equal, byte for byte.
- **Record:** `RECORD.txt` has the checksums, the tools and the machines. The same file is in the repository as `verification/compiler/RECORD.txt`.
- **Pack:** made and tried by a workflow too. It unpacked the file below, put the two programs in place and ran the first command of Rattle's README with them.

| File in the pack | SHA-256                                                            |
| ---------------- | ------------------------------------------------------------------ |
| `rattle`         | `f33002fbf311d44a0c1d4df229dbcbed5bdb06e401a992fb12f615fdc35747e0` |
| `antt`           | `55f2587edfe34a4f843495b76ab23f3bd9d75234a68aae300c6ef269ade8918a` |

`SHA256SUMS` has the sum of the pack itself.

## How to use it

You need what [Rattle's README](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/README.md) asks for, apart from the hours of building: x86-64 Linux with AVX2, 16 GiB of memory, about 10 GB of disk, network access, gcc, and Bazelisk installed as `bazel`.

```sh
curl -LO https://github.com/HiradEmami/rattlify/releases/download/rattle-compiler-3237c14/rattle-3237c14-x86_64-linux.tar.xz
tar -xJf rattle-3237c14-x86_64-linux.tar.xz
cd rattle-3237c14-x86_64-linux

git clone https://github.com/anthropics/rattle ../rattle
git -C ../rattle checkout 3237c1496bb7566637d2bacf51c67d8c984d4e56
sha256sum --check SHA256SUMS
install -D rattle ../rattle/rattle/build/rattle
install -D antt ../rattle/rattle/build/cargo/release/antt

cd ../rattle/rattle
echo hello | bazel run //tests/programs/cat
```

The last command is the first one of Rattle's README. It proves a small program, runs it and prints `hello`. The first build takes about ten minutes on four cores, because Bazel builds its own AnTT and checks Rattle's logic and standard library. From there, go on with the course at the lesson "Run your first verified program".

## What to know

- It is for x86-64 Linux only, and it was tried only on GitHub's Ubuntu 24.04 runners. The two programs are statically linked.
- It belongs to that one commit of Rattle. Rattle is still changing, and with another commit of its source it may not work.
- The build ran once. It shows that its own last two stages are equal, and not that a second build gives the same bytes.
- No theorem covers the compiler itself, as Rattle's bootstrap says when it ends.
- Rattle is copyright 2026 Anthropic PBC, under the Apache License 2.0. The pack has `LICENSE`, `NOTICE`, and in `licenses/` the licence and the notice of every part of Rattle's source.
