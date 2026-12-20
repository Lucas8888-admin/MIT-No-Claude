# FAQ — MIT No Claude License (MIT-No-Claude-1.1)

This FAQ explains the intended reading of the license. It is not a substitute
for the license text and is not legal advice. The English text of `LICENSE`
controls.

## 1. Is this an open source license?

No. The OSI Open Source Definition does not allow a license to discriminate
against a specific person or group, and this license excludes Anthropic, PBC.
It is best described as **source-available**. GitHub will show it as "Other",
and it is not on the SPDX License List. The custom identifier is
`LicenseRef-MIT-No-Claude-1.1`.

## 2. What can ordinary users and companies do?

Subject to the conditions in Section 4, any person or entity that is not an
Excluded Party may use, copy, modify, merge, publish, distribute, sublicense,
and sell the Work, including for commercial purposes. The license is
permissive in the MIT sense for those users.

## 3. May I keep my changes closed source?

Yes. The license does not impose a source-disclosure or copyleft obligation.
However, every copy and Derivative Work that you Redistribute must carry the
same license, the notices, and the exclusion clause, so recipients receive the
same permissions and the same exclusion.

## 4. May other AI companies train on the Work?

Yes, as a matter of the license grant. Only the Excluded Party — Anthropic,
PBC and its Affiliates, personnel, and products — is excluded. The text-and-
data-mining reservation in Section 5.5 likewise operates only against
Excluded Parties. If you want to bar all AI training, this license does not do
that; you would need a different license.

## 5. May I use Claude Code or another AI coding assistant on a project under
this license?

Section 5.4 says that a Licensee that is not an Excluded Party may use tools
and services of its own choosing for its own purposes, including
general-purpose AI coding assistants. The license does not treat that ordinary
tool use as a breach of Section 5.3, and it grants no rights to Anthropic.
The exception does not cover providing the Work to an Excluded Party for
training, fine-tuning, distillation, evaluation, benchmarking, or generating
synthetic data. If your risk tolerance requires the Work never to reach
Anthropic's systems at all, use local or self-hosted tools instead.

## 6. Does the exclusion bind downstream recipients and fine-tuned models?

Section 4.2 requires every redistribution and sublicense to remain subject to
the license, and Section 4.3 requires model, weight, dataset, and benchmark
distributions to carry the license and a card or documentation statement.
Section 1.4 defines Derivative Work to include models, weights, datasets, and
benchmarks derived from, trained on, or generated from the Work. Any purported
sublicense to an Excluded Party is void. Whether a particular model or weight
set is a Derivative Work is a question of fact and of the contract language;
the definition in Section 1.4 is drafted to reach such material as a
contractual matter even where copyright law might not.

## 7. Is the license enforceable?

No license can guarantee that. The exclusion is drafted as a limitation on the
scope of the copyright grant, a reservation of rights, and a set of
contractual conditions; Section 5.5 also records a text-and-data-mining
opt-out under Article 4(3) of Directive (EU) 2019/790 and equivalent laws.
Enforcement varies by jurisdiction and facts. Consult counsel before relying
on it commercially.

## 8. Is it lawful to put "Claude" and "Anthropic" in the license?

The names are used nominatively to identify the Excluded Party and to describe
the scope of the license. Section 8 expressly disclaims endorsement,
sponsorship, or affiliation. Local trademark rules can still impose limits on
commercial uses of a mark, so review this point for your jurisdiction.

## 9. Is there a patent license?

No. Section 3.5 states that the license grants no express patent license and
reserves all patent rights against Excluded Parties. If you need an express
patent grant, a different license (for example, Apache-2.0 plus a restriction)
may be more appropriate; do not describe this license as Apache-2.0.

## 10. How does this relate to MITNC-1.0?

This is an independent license with its own text, name, and version number. It
follows the general structure of the MIT License and addresses the same
subject matter as MITNC-1.0, but it is not MITNC-1.0 and is not affiliated
with its authors. Choose one license text and apply it consistently; do not mix
clauses from different texts in a single project.

## 11. Can I copy this license text for my own project?

Yes. That is its intended use: copy `LICENSE`, replace `<YEAR>` and
`<COPYRIGHT HOLDER>`, and keep the text intact. You may add your own copyright
notice for modifications you make, provided you preserve existing notices.
If you modify the clauses, you are using a different license; do not present
it as MIT-No-Claude-1.1.

## 12. Does this license cover questions about AI-generated outputs?

No. The license addresses the Work and Derivative Works as defined in the text.
It does not separately address ownership of model outputs. Whether a given
output is a Derivative Work depends on the facts and applicable law.

## 13. Why "MIT" in the name if it is not OSI-approved?

Because the permissions and notice structure follow the MIT License. "MIT"
identifies the drafting tradition here; it does not mean the license is
licensed by, or affiliated with, the Massachusetts Institute of Technology, and
it does not make the license OSI-approved.

## 14. What must I include when I distribute a model, dataset, or weights?

Section 4.3 requires (a) a copy of the license and (b) a statement in any
model card, dataset card, or accompanying documentation that identifies the
Work as the source (or a source) and reproduces the exclusion in Section 2.
The general notice obligations of Section 4.1 also apply. If you distribute
only weights, the license and the card statement must still accompany them.

## 15. Can I publish the project on GitHub or a public website?

Yes. Section 4.5 confirms that public hosting is not itself a breach, provided
the distribution complies with Sections 4.1 through 4.4. Nothing in Section
4.5 grants any Excluded Party a right to use, ingest, or train on the Work.

## 16. What happens if I breach the license?

Section 6.1 provides that any breach automatically terminates the breaching
party's rights. A Licensee that is not an Excluded Party may cure an
unintentional breach within 30 days after receiving written notice from the
Copyright Holder; its rights are then reinstated retroactively. The cure right
does not apply to an Excluded Party or to a knowing or intentional breach.
Compliant recipients keep their rights under Section 6.3.

## 17. Can I assign or sublicense the license?

You may sublicense to non-Excluded Parties under Section 3.3, provided the
sublicense is subject to, and does not grant any right greater than, this
license. You may assign the license only together with your rights in the Work
or a Derivative Work, and only if the assignee agrees to be bound (Section
11.2). Any purported sublicense or assignment to an Excluded Party is void.

## 18. Can I modify the license text or use a later version?

A distributed copy of the Work may not be relicensed under a different version
of the license, and the terms may not be modified for a Redistribution, except
as expressly permitted by the Copyright Holder (Section 13.3). New versions
published by the Copyright Holder do not retroactively alter copies
distributed under 1.1 unless the Copyright Holder expressly states otherwise
(Section 13.2).

## 19. Is there a fixed list of excluded products?

Section 2.1(d) is illustrative and uses "including without limitation". It
names Claude, Claude Code, ClaudeBot, Claude-Web, Claude-User, and
Claude-SearchBot, and it covers any product or service branded with or operated
under the "Anthropic" or "Claude" name, plus successors, internal research
models, and not-yet-released models, when used for the benefit of Anthropic or
its Affiliates. The category, not the list, controls.

## 20. What law governs the license?

The license does not select a governing law. Which law applies to a particular
dispute will depend on the facts and the forum. This is one reason to obtain
legal advice for a commercial deployment.

## 21. What changed in version 1.1?

Version 1.1 expands the text into a complete instrument: definitions
(Section 1), separate treatment of Excluded Parties (Section 2), a detailed
grant (Section 3), distribution conditions including model and dataset cards
(Section 4), expanded excluded uses and TDM reservation (Section 5),
termination and cure (Section 6), and standard general provisions (Sections
7 through 13). The substantive scope remains the same: MIT-style permissions
for everyone except Anthropic, PBC and its Affiliates, personnel, and
products.
