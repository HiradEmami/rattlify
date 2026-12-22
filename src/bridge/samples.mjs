// The small program "which of two numbers is bigger?" in five languages. Code is the same for readers of all languages.

// Rattle's version is the example from its own guide, in four parts. The names belong to text.price.parts.
export const RATTLE = {
  code: `pub fn max(x: u8, y: u8) -> u8
{
    if x < y { y } else { x }
}`,
  promise: `#[total]
ensures { result ≡ specs.larger x y }`,
  meaning: `from Prim.Native.Nat use ℕ
from native.Bool use ltb
from std.Bool use cond
abbrev pub larger : ℕ → ℕ → ℕ
larger x y = cond (ltb x y) y x`,
  proof: `from RattleGenerated.Prelude use ThisTarget
mod proofs ⦃this_target : ThisTarget⦄ where
use Rattle.a.crate.needs as needs
from std.Logic use inl, inr
pub max {𝓁} : needs.max-needs {𝓁}
max = record { returns = λ known. elim known.if-x-y.branch [ inl way ↦ grind_qf | inr way ↦ grind_qf ] }`,
};

// The others, in the order of their buttons
export const OTHERS = {
  py: `def max(x, y):
    return y if x < y else x`,
  ts: `function max(x: number, y: number) {
  return x < y ? y : x;
}`,
  rs: `pub fn max(x: u8, y: u8) -> u8 {
    if x < y { y } else { x }
}`,
  c: `#include <stdint.h>
uint8_t max(uint8_t x, uint8_t y) {
    return x < y ? y : x;
}`,
};
