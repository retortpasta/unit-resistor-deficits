# A sharp high-resistance threshold for unit-resistor networks

Prepared for Yusuke Saito with OpenAI Codex · 10 December 2026 · Unrefereed research note.

For each **n ≥ 8**, the greatest effective resistance attainable with n one-ohm resistors, but not with n resistors using only recursive series, parallel, Wheatstone bridge and fork constructions, is **n − 111/16 ohms**. Networks are loopless two-terminal multigraphs whose edges all lie on simple terminal-to-terminal paths. No discrepancy occurs through seven resistors.

Contracting bridges preserves the deficit n − R. A bound on the resulting core reduces the theorem for arbitrarily large n to exact enumeration through eight edges and a series/parallel check with nine edges. The eight-resistor comparison itself is part of the established finite literature; the contribution here is the sharp threshold for every n.

[English PDF](paper/main.pdf) · [Proof](PROOF.md) · [LaTeX source](paper/main.tex). Run **node verify.mjs** for exact rational arithmetic and reproduction of both known prefixes. No dependencies. The linked proof credits [OEIS A337516](https://oeis.org/A337516), [OEIS A337517](https://oeis.org/A337517), and Joel Karnofsky's earlier resistor enumeration. No matching all-n threshold was found in a targeted literature search on December 10, 2026; no priority is claimed. OpenAI Codex assisted in research, proof, enumeration and drafting.

Code: [MIT](LICENSE). Manuscript and prose: [CC BY 4.0](LICENSE-docs).
