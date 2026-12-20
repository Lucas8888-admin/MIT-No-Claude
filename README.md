# MIT-No-Claude License (MNC-2.0)

**Version 2.0 — Draft Specification**  
`SPDX-License-Identifier: LicenseRef-MIT-No-Claude-2.0`

**Source-available · Not OSI-approved open source · MIT-derived use-restricted license**

The MIT-No-Claude License 2.0 permits broad use, modification, commercial
exploitation, and redistribution of software, subject to one strict condition:
**no use with Claude is permitted without the prior express written
authorization of the Copyright Holder.** Use with other AI systems is
permitted.

This repository contains the complete English license text, a Chinese
reference translation, adoption instructions, a compliance guide, an exception
policy, and a FAQ. The official website is
[mnc.moespark.dev](https://mnc.moespark.dev/).

## Status

- **Draft specification.** Version 2.0 is published for public review and
  legal review. It is not legal advice and has not been reviewed by counsel
  for any particular jurisdiction. Obtain qualified legal advice before
  relying on it for a commercial project.
- **Not open source.** The license restricts use with a specific AI service.
  It does not meet the Open Source Definition and must not be described as
  "open source," "OSI-approved," or "unrestricted." "Source-available" is the
  accurate description.
- **Not the MIT License.** "MIT-derived" describes the permissive licensing
  structure on which the license is based. This is a different license with a
  use restriction. It is not affiliated with or endorsed by the Massachusetts
  Institute of Technology, the Open Source Initiative, or Anthropic PBC.
- **Custom SPDX identifier.** `LicenseRef-MIT-No-Claude-2.0` is a custom
  `LicenseRef`; it is not registered on the SPDX License List. GitHub will
  classify the license as "Other."

## What the license does

### Permitted

For every person and entity that accepts the license:

- Use, copy, store, and run the software.
- Modify, adapt, translate, and create derivative works.
- Merge the software with other software and materials.
- Publish, distribute, sublicense, and sell copies.
- Use the software for personal, educational, research, internal, and
  commercial purposes.
- Use the software with AI systems that are not Claude, including
  general-purpose AI coding assistants, local models, hosted services, and
  development tools.
- Keep modifications private. The license has no source-disclosure or
  copyleft requirement.

### Prohibited without written authorization

- Any use with Claude: uploading, pasting, processing, analyzing, debugging,
  modifying, generating code, training, fine-tuning, evaluating,
  benchmarking, embedding, or creating synthetic data.
- Use through Claude-branded products, Claude models, the Anthropic Claude
  API, Claude Code, desktop or web clients, agents, IDE or browser
  extensions, enterprise deployments, or third-party integrations that invoke
  Claude.
- Using Claude to create, refactor, test, document, translate, or optimize
  code, documentation, datasets, benchmarks, models, or model weights based on
  or derived from the software.
- Authorizing, procuring, facilitating, or knowingly enabling another person
  or service to do any of the above.
- Circumventing the restriction through intermediaries, account sharing,
  relays, wrappers, multiple accounts, or other mechanisms.

The restriction covers **all Claude products, models, APIs, clients, and
third-party integrations**. A tool that can use Claude and other models is
permitted only for processing that does not invoke Claude.

## What changed in 2.0

Version 2.0 is a new generation of the license, not a revision of 1.1. It
moves the restriction from the identity of a party to the use of a particular
AI service:

- **Restriction model.** Version 1.1 excluded Anthropic and its affiliates as
  parties. Version 2.0 permits every party, but prohibits use with Claude
  unless the Copyright Holder issues a written authorization.
- **Claude scope.** Version 2.0 defines Claude to cover Claude-branded
  products, models, APIs, clients, agents, enterprise deployments, local or
  self-hosted deployments, and third-party integrations that invoke Claude.
- **Other AI.** Version 2.0 expressly permits use with AI systems that are
  not Claude, including mixed tools for their non-Claude processing.
- **Authorization.** Version 2.0 replaces the 1.1 entity exclusion with a
  formal written-authorization process under Section 8.
- **Termination.** Version 2.0 does not provide a cure period as of right.
  Rights terminate automatically upon material breach to the extent permitted
  by law, and reinstatement requires a written instrument from the Copyright
  Holder.
- **Additional terms.** Version 2.0 adds formal definitions of "Claude,"
  "use with Claude," third-party components, other AI systems, and written
  authorization; it also adds express provisions on third-party integrations,
  mixed tools, circumvention, compliant recipients, and third-party
  components.

Version 1.1 remains available in the [v1.1 tag](https://github.com/Lucas8888-admin/MIT-No-Claude/tree/v1.1)
and in [archive/1.1](archive/1.1/). A copy distributed under 1.1 remains
governed by 1.1. A copy distributed under 2.0 is governed by 2.0.

## License structure

| Section | Subject |
|---|---|
| Preamble | Source-available status, scope, and draft notice |
| 1 | Definitions: software, substantial portion, Claude, Anthropic, affiliate, use with Claude, licensee, copyright holder, written authorization, derivative work, redistribute, third-party components, other AI system |
| 2 | Grant of rights; conditions; scope; no express patent license; no trademark license; acceptance; no rights for Claude use |
| 3 | Strict prohibition on use with Claude; prohibited activities; all products and channels; third-party integrations; no implied permission; licensee responsibility |
| 4 | Other AI systems; mixed systems; outputs; third-party terms; no endorsement |
| 5 | Redistribution requirements; notices; no misrepresentation; additional terms; public distribution; third-party components |
| 6 | Derivative works; distribution; preservation of restrictions; original contributions; AI-generated materials; naming |
| 7 | Commercial use; no exemption; paid services; commercial Claude use |
| 8 | Exceptions and written authorization; requirements; no sublicensing; scope; revocation; register |
| 9 | No circumvention; ordinary interoperability; security research; no duty to monitor; burden of verification |
| 10 | Material breach; termination; reinstatement; notice; remedies; compliant recipients; survival |
| 11 | Disclaimer of warranty; limitation of liability; mandatory law; licensee responsibility |
| 12 | Interpretation and scope; third-party rights; third-party components; assignment; no agency; prior versions |
| 13 | Severability |
| 14 | Entire license |
| 15 | Versioning and draft status |

## Files

| File | Description |
|---|---|
| `LICENSE` | Controlling English license text, version 2.0 |
| `LICENSE.zh-CN.md` | Chinese reference translation; the English text controls |
| `README.md` | This file |
| `README.zh-CN.md` | Chinese README |
| `COMPLIANCE.md` | Practical compliance guide for maintainers, redistributors, and AI-tool users |
| `COMPLIANCE.zh-CN.md` | Chinese compliance guide |
| `EXCEPTIONS.md` | Written-authorization policy and request process |
| `EXCEPTIONS.zh-CN.md` | Chinese exception policy |
| `EXCEPTION-GRANT-TEMPLATE.md` | Bilingual template for a written authorization |
| `FAQ.md` | English FAQ |
| `FAQ.zh-CN.md` | Chinese FAQ |
| `NOTICE` | Notice and attribution example |
| `VERSION` | Current license version |
| `CHANGELOG.md` | Version history |
| `CHANGELOG.zh-CN.md` | Chinese changelog |
| `archive/1.1/` | Archived version 1.1 license text and README |
| `site/` | Source for the official website at [mnc.moespark.dev](https://mnc.moespark.dev/) |

## How to apply

1. Copy `LICENSE` to the root of your project and replace `<YEAR>` and
   `<COPYRIGHT HOLDER>` in the copyright line.
2. Add the SPDX identifier to source files or project metadata:

   ```text
   SPDX-License-Identifier: LicenseRef-MIT-No-Claude-2.0
   ```

3. Add a license notice to the README:

   ```text
   This project is licensed under the MIT-No-Claude License 2.0
   (LicenseRef-MIT-No-Claude-2.0). Commercial use, modification, and
   redistribution are permitted. Use with Claude requires prior written
   authorization from the Copyright Holder.
   ```

4. Keep the full license text in every source archive, binary archive,
   package, container image, documentation bundle, model release, and dataset
   release.
5. Identify substantial modifications in a changelog, NOTICE file, or
   per-file notice.
6. If you distribute model weights, datasets, or benchmarks, include the
   license and a model card, dataset card, or documentation statement that
   identifies the source and states the Claude restriction.
7. Do not describe the project as open source, OSI-approved, MIT-licensed, or
   unrestricted.
8. If you want to permit Claude use for a specific project, obtain a written
   authorization from the Copyright Holder before that use begins. See
   [EXCEPTIONS.md](EXCEPTIONS.md).

## Written authorizations

Only the Copyright Holder may grant permission to use the software with
Claude. A request is not permission, and no use may begin before a written
authorization is issued. The authorization must identify the software, the
Claude product or integration, the permitted activities, the authorized
person or entity, and any duration or conditions. See
[EXCEPTIONS.md](EXCEPTIONS.md) and
[EXCEPTION-GRANT-TEMPLATE.md](EXCEPTION-GRANT-TEMPLATE.md).

## Compliance and enforcement

- Any use with Claude without a written authorization is a material breach.
- Rights terminate automatically upon material breach to the extent permitted
  by law. No cure period is provided as of right.
- Reinstatement requires an express written instrument signed by the Copyright
  Holder.
- Compliant downstream recipients retain their rights, but recipients that
  knew or should have known of an unauthorized distribution do not benefit.
- The Copyright Holder may seek injunctive relief, damages, profits,
  disgorgement, and attorneys' fees to the extent available under applicable
  law.

See [COMPLIANCE.md](COMPLIANCE.md) for checklists, tool-verification
procedures, exception workflows, and violation handling.

## Important limitations

- **Not legal advice.** Enforceability of a use restriction depends on
  jurisdiction, contract formation, copyright law, and the facts of each
  case. Have counsel review the license before relying on it.
- **Only the Copyright Holder's rights.** The license cannot restrict
  third-party components beyond the Copyright Holder's authority. Third-party
  components remain under their own licenses.
- **Ideas and facts are not restricted.** The license does not grant rights in
  ideas, facts, algorithms as such, or other subject matter not protected by
  applicable law.
- **No express patent license.** The license grants no express patent
  license.
- **Trademarks are nominative.** "Anthropic," "Claude," "MIT," and "Open
  Source Initiative" are used to identify the restricted service, the
  licensing tradition, or the legal status of the license. The license
  disclaims endorsement and affiliation.
- **Draft status.** Version 2.0 has not been finalized after legal review.
  Review the [CHANGELOG.md](CHANGELOG.md) and the current status before
  adopting it.

## History and versions

- **2.0 (Draft).** Use-restricted model covering all Claude products,
  models, APIs, clients, and third-party integrations.
- **1.1.** Entity-exclusion model excluding Anthropic, PBC and its affiliates.
- **1.0.** Initial short-form entity-exclusion license.

The current version is recorded in [VERSION](VERSION). The archived 1.1 text
is in [archive/1.1](archive/1.1/), and the full history is available in Git
and on the [versions page](https://mnc.moespark.dev/versions).

## Documentation

- [License (English)](LICENSE)
- [License (Chinese reference)](LICENSE.zh-CN.md)
- [FAQ (English)](FAQ.md)
- [FAQ (Chinese)](FAQ.zh-CN.md)
- [Compliance guide (English)](COMPLIANCE.md)
- [Compliance guide (Chinese)](COMPLIANCE.zh-CN.md)
- [Exception policy (English)](EXCEPTIONS.md)
- [Exception policy (Chinese)](EXCEPTIONS.zh-CN.md)
- [Exception grant template](EXCEPTION-GRANT-TEMPLATE.md)
- [Changelog (English)](CHANGELOG.md)
- [Changelog (Chinese)](CHANGELOG.zh-CN.md)
- [Version 1.1 archive](archive/1.1/LICENSE)
- [Website](https://mnc.moespark.dev/)

## License of this repository

The license text, explanatory documents, and website content in this
repository are provided for review and adoption. The MIT-No-Claude License
2.0 itself may be copied and used to license a project, with the copyright
notice completed for that project. The name and text of the license may not be
modified except by the Copyright Holder and published as a new version. The
license project does not grant rights under any third-party trademark or under
any third-party code.

This repository's own documentation is licensed under the same terms as the
license text unless a file states otherwise. It is source-available, not
OSI-approved open source.
