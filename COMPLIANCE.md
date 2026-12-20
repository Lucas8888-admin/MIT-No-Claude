# Compliance Guide — MIT No Claude License 1.1

This guide explains how to apply and comply with the MIT No Claude License
(MIT-No-Claude-1.1). It is a practical checklist, not legal advice, and it does
not modify the license. The English text of `LICENSE` controls.

## 1. At a glance

| License requirement | Where it appears | What to do |
|---|---|---|
| Include copyright, license, and exclusion notices | Sections 4.1, 4.2, 4.4 | Keep `LICENSE` in the repository and in every release artifact; do not strip notices |
| Mark modifications | Section 4.1(c) | Keep a changelog or per-file notice of changes |
| Make redistributions subject to the same license | Sections 4.2, 13.3 | Pass the license and exclusion to every recipient; do not add conflicting terms |
| Model, weight, dataset, and benchmark distributions | Section 4.3 | Include the license and a model card, dataset card, or documentation statement |
| No rights for Excluded Parties | Sections 2, 3.2, 5.1, 5.2 | Do not grant, sublicense, or knowingly provide the Work to Anthropic or its Affiliates for any purpose |
| Public hosting is allowed | Section 4.5 | Hosting the Work publicly is permitted if the distribution conditions are met |
| Independent tool use | Section 5.4 | Using your own tools, including AI coding assistants, is allowed for your own purposes, subject to the carve-out in Section 5.4 |
| Termination and cure | Section 6 | Breach terminates rights; a non-Excluded Party may cure an unintentional breach within 30 days of written notice |

## 2. Maintainer checklist

When you release a project under this license:

1. Copy `LICENSE` into the repository root and replace `<YEAR>` and
   `<COPYRIGHT HOLDER>`.
2. Add `SPDX-License-Identifier: LicenseRef-MIT-No-Claude-1.1` to source
   files, or at least to the project metadata and the README.
3. Add a short license statement to the README, for example:

   ```text
   This project is licensed under the MIT No Claude License 1.1
   (LicenseRef-MIT-No-Claude-1.1). See LICENSE.
   ```

4. Add a `NOTICE` file if your project includes third-party material or if
   you want to record attribution and modification information separately.
5. Check every release artifact: source archive, binary archive, container
   image, package, documentation bundle, and dataset. Each should contain the
   full `LICENSE` text. Do not rely on a link alone for offline artifacts.
6. If you publish model weights or datasets, include a model card or dataset
   card that names the source and reproduces the exclusion clause in
   Section 2.
7. Do not advertise the project as "OSI-approved open source". Use
   "source-available" and state the license name accurately.
8. Record the version of the license you apply. A copy distributed under 1.1
   should carry the 1.1 text; do not silently swap it for a later version.

## 3. Redistributor checklist

If you redistribute the Work or a Derivative Work:

- Keep the copyright notice, the full license text, and the modification
  notice.
- Pass the same license to recipients. You may not impose an additional term
  that restricts the rights granted by the license, grants rights to an
  Excluded Party, or removes the exclusion.
- Do not sublicense, assign, sell, transfer, or knowingly provide the Work to
  an Excluded Party, or authorize an Excluded Party to use it.
- If the Work is combined with code under other licenses, satisfy those
  licenses as well and keep their notices. Do not remove third-party notices.
- A public repository or website is permitted under Section 4.5 as long as
  the distribution conditions are met.

## 4. Using AI tools

Section 5.4 allows a Licensee that is not an Excluded Party to use tools and
services of its own choosing for its own purposes, including general-purpose
AI coding assistants. It does not grant Anthropic any right to retain, train
on, fine-tune on, evaluate on, distill from, or otherwise exploit the Work.

The carve-out in Section 5.4 does not cover providing the Work to an Excluded
Party for training, fine-tuning, distillation, evaluation, benchmarking, or
the generation of synthetic data. If your policy requires that the Work never
reach Anthropic's systems at all, use local or self-hosted tools.

## 5. Derivative models, weights, and datasets

Section 1.4 defines Derivative Work to include models, weights, datasets, and
benchmarks derived from, trained on, fine-tuned on, distilled from, evaluated
on, benchmarked on, or generated from the Work. When you distribute such
material:

- Include a copy of the license.
- Include a model card, dataset card, or accompanying documentation that
  identifies the Work as a source and reproduces the exclusion clause.
- Keep the distribution subject to the license. Do not add terms that grant
  rights to an Excluded Party.
- If you publish only the weights and not the training code, the license and
  the card statement still travel with the weights.

## 6. Public hosting and downloads

Public hosting is expressly permitted. The license does not require you to
block public access to a repository or website. The exclusion operates against
Excluded Parties; it does not make publication itself a breach. A hosted copy
should still carry the notices and license required by Section 4.1.

## 7. If a breach occurs

Breach of the license automatically terminates the breaching party's rights.
If you are a non-Excluded Party and the breach was unintentional, you may cure
it within 30 days after receiving written notice from the Copyright Holder;
your rights are then reinstated retroactively. If you are an Excluded Party or
the breach was knowing or intentional, the cure provision does not apply.

Keep records of the notice, the breach, and the cure. Compliant recipients who
received the Work from the breaching party keep their rights under Section
6.3.

## 8. Version and language

The English version controls. Chinese and other translations are for
convenience only. Version 1.1 is the current text; new versions do not
retroactively alter copies distributed under 1.1 unless the Copyright Holder
expressly states otherwise.

## 9. Sample NOTICE

```text
Copyright (c) 2026 <Copyright Holder>

This project is licensed under the MIT No Claude License 1.1
(SPDX-License-Identifier: LicenseRef-MIT-No-Claude-1.1).
The full license text is in LICENSE. The license excludes Anthropic, PBC and
its Affiliates, personnel, and products from any license grant. See Sections
2 and 5 of LICENSE.
```

## 10. Escalation

This guide is not legal advice. For a commercial project, a model release, or
a dispute, have counsel review the license, the distribution artifacts, and the
facts of the use. Questions about the license text should be resolved by
reference to `LICENSE`; the FAQ and this guide are explanatory only.
