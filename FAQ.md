# FAQ — MIT-No-Claude License (MNC-2.0)

This FAQ explains the intended reading of the MIT-No-Claude License 2.0. It is
a guide, not a substitute for the license text, and it is not legal advice.
The English text of `LICENSE` controls. Version 2.0 is a draft specification
and should be reviewed by qualified counsel before it is relied on for a
particular project.

## Status and identity

### 1. Is MNC-2.0 an open source license?

No. The Open Source Definition requires a license not to discriminate against
specific fields of use or groups. MNC-2.0 restricts use with Claude, so it does
not meet that definition and must not be described as open source or
OSI-approved. The accurate description is **source-available**. GitHub will
classify the license as "Other."

### 2. Is MNC-2.0 the MIT License?

No. The name "MIT-derived" describes the permissive licensing structure on
which the license is based. MNC-2.0 is a separate license with a use
restriction. It is not the MIT License, and it is not affiliated with or
endorsed by the Massachusetts Institute of Technology. A project that contains
third-party code licensed under the MIT License must continue to comply with
the MIT License for that code. MNC-2.0 cannot remove or replace the terms of
third-party MIT code.

### 3. Is version 2.0 final?

No. Version 2.0 is published as a **draft specification for legal review**.
It has not been reviewed by counsel for any particular jurisdiction. The
Copyright Holder should obtain legal advice before relying on the text for a
commercial project.

### 4. What is the license identifier?

`LicenseRef-MIT-No-Claude-2.0`. The `LicenseRef-` prefix is required because
this is a custom license and is not on the SPDX License List. The identifier
is not registered with SPDX.

### 5. Is MNC-2.0 a copyleft license?

No. It does not require a Licensee to publish its modifications or provide
source code. It is not a copyleft license. Redistributions must carry the
license and notices, but modification can remain private.

## Core restriction

### 6. What is the core rule of MNC-2.0?

A Licensee may use, modify, and redistribute the software, including for
commercial purposes, but may not Use the Software with Claude unless the
Copyright Holder issues a prior written authorization. The restriction covers
all Claude products and all channels, including third-party integrations.

### 7. Does MNC-2.0 still exclude Anthropic as a party?

No. Version 2.0 does not use the party-exclusion model of version 1.1. It
prohibits **use with Claude**, not the mere participation of a particular
entity. An entity, including Anthropic, may use the software for purposes that
do not involve Claude, subject to the license. An entity may also be a
Licensee for non-Claude use. The restriction attaches to Claude use, not to
every activity of any particular company.

Version 1.1's party-exclusion text remains available in the
[version 1.1 archive](archive/1.1/LICENSE). A project that needs an
entity-level exclusion can adopt version 1.1 or can request a revision of 2.0
before finalization.

### 8. What counts as "Claude"?

Section 1.3 defines Claude to include:

- Claude-branded conversational products.
- Claude model families and their derivatives.
- Anthropic Claude APIs and developer services.
- Claude desktop, web, mobile, command-line, IDE, and browser applications.
- Third-party applications, integrations, plugins, agents, gateways, proxies,
  wrappers, and services that invoke or provide access to Claude, to the
  extent of the invocation.
- Hosted, self-hosted, embedded, local, and remotely hosted deployments of
  Claude.
- Internal, preview, experimental, unreleased, and successor models
  designated by Anthropic as part of the Claude family.

A change of name, interface, hosting provider, distribution channel, or
business model does not remove a service from the definition if it continues
to use Claude.

### 9. Does "ALL Claude products" include third-party integrations?

Yes. If a third-party tool invokes Claude to process the software, the use is
within the definition of Use with Claude. This is true even if the tool also
offers non-Claude models, is marketed as "multi-model," or does not display
the Claude name. The restriction applies to the Claude-invoking part of the
tool's processing.

### 10. Does the prohibition cover Claude Code, the Claude API, local models,
and enterprise deployments?

Yes. Section 3.3 applies regardless of whether Claude is accessed through an
official Anthropic product, an API, a developer platform, a third-party
integration, an intermediary, a locally hosted or self-hosted environment, an
agent, an IDE extension, a browser extension, a command-line tool, or an
enterprise, team, personal, free, paid, preview, or research account.

### 11. Is a tool that uses Claude but does not say so covered?

Yes, if the Licensee knows or reasonably should know that Claude is involved.
Section 1.6 and Section 3.4 reject the view that the absence of Claude
branding is decisive. A provider's statement that a service is "AI-agnostic,"
"multi-model," or "open" does not avoid the restriction where Claude is in
fact used.

### 12. How can a Licensee determine whether a tool uses Claude?

There is no single technical test. Practical steps include:

- reading the provider's model list, routing documentation, and subprocessor
  list;
- checking whether the specific feature, mode, or model selected uses Claude;
- asking the provider in writing and retaining the answer;
- disabling Claude models or Claude-backed features when available;
- using a local or self-hosted model whose weights and runtime can be
  verified; and
- documenting the tool and model used for each project or release.

A general marketing statement is not a substitute for verification. A
Licensee that processes the software with an AI tool bears the burden of
determining whether the tool invokes Claude.

### 13. Is use with ChatGPT, Gemini, Copilot, Cursor, or another AI assistant
permitted?

Use with an AI system that is not Claude is permitted under Section 4, provided
that the specific mode or feature does not invoke Claude. Some commercial
assistants offer multiple models and may route a request to Claude. A Licensee
must check the model actually used. If Claude is invoked for the processing,
the use is prohibited without a written authorization, even if the tool also
offers non-Claude models.

### 14. Is a mixed tool allowed for its non-Claude part?

Yes. Section 4.2 provides that a tool that can invoke both Claude and other AI
systems is an Other AI System only for the part of the use that does not
invoke Claude. Any processing by Claude is governed by Section 3 and requires
a written authorization.

### 15. Does the license restrict using Claude for unrelated work?

The license applies to the Software. Using Claude for work that does not
involve the Software, a Substantial Portion of it, or a Derivative Work is not
Use with Claude under this license. A Licensee should not assume, however,
that a clean-room reimplementation is permissible if Claude was given the
Software, a Substantial Portion, or a description that reproduces protected
expression. The facts of each case matter.

### 16. Can Claude be used to generate an independent reimplementation?

Not if Claude accesses, receives, or processes the Software or a Substantial
Portion of it. The license prohibits using Claude to generate code based on or
derived from the Software. A genuinely independent implementation that does
not use the Software or its protected expression raises different questions,
but it should be reviewed with counsel. The license does not restrict ideas,
facts, or functional principles that are not protected by copyright.

### 17. Does the license restrict use of the software with other AI systems?

No. Section 4 expressly permits use with AI systems that are not Claude,
including local models, hosted services, general-purpose coding assistants,
agents, and development tools. Such use remains subject to the rest of the
license and to applicable third-party terms.

## Software, models, and data

### 18. Does the license cover model weights, datasets, and benchmarks?

Yes. The definition of "Software" includes model weights, datasets,
benchmarks, prompts, evaluation materials, and research materials distributed
under the license. "Derivative Work" includes models, weights, datasets,
benchmarks, and other materials derived from, trained on, or generated from
the Software. Use of those materials with Claude is prohibited without a
written authorization.

### 19. May a non-Claude AI model be trained on the software?

The license does not prohibit training a non-Claude model on the software.
The resulting model, weights, or dataset may be a Derivative Work and must
comply with the license when distributed. The training process must not use
Claude. If the resulting model is later used with Claude, that use is
prohibited without a written authorization.

### 20. May a Licensee keep model weights or datasets private?

Yes. The license does not impose a source-disclosure or copyleft requirement.
A Licensee may keep modifications and derived materials private. If the
Licensee distributes them, the redistribution conditions apply.

### 21. Does the license require attribution in model cards?

Section 5 requires the license and notices in redistributions. For a model,
dataset, or benchmark release, the Licensee should include the license and
retain or add a model card, dataset card, or documentation statement that
identifies the source and states the Claude restriction. This is good practice
even where the license's minimum notice requirement could be met in another
form.

### 22. Are prompts and evaluation materials covered?

Yes, where they are distributed under the license or are derived from the
Software. Prompt text and evaluation materials can be original works or
confidential information; the license does not require their publication.
Processing them with Claude is Use with Claude.

## Permitted use and distribution

### 23. Is commercial use permitted?

Yes. Section 7 permits commercial use, including selling, licensing,
distributing, hosting, and otherwise commercially exploiting the software and
derivative works. Commercial use does not waive Section 3. A commercial
customer of Anthropic or a paid Claude plan does not receive any permission
under this license.

### 24. May the software be sold or sublicensed?

Yes, subject to the license. A Licensee may sell copies, grant sublicenses,
and charge for services, support, hosting, integration, customization, or
training. Every sublicense must be subject to this license and must not grant
greater rights. A sublicensee receives no authority to grant a written
authorization for Claude use.

### 25. How must a redistribution be made?

A redistribution must retain the copyright notice, include a complete copy of
the license, preserve disclaimers and attribution notices, identify
substantial modifications, inform recipients of the Claude restriction, and
provide a copy of or working link to the license. A public repository or
website is permitted, but public availability does not grant permission to use
the software with Claude.

### 26. Must modifications be published?

No. If a Licensee distributes a modified copy, it must identify the
modifications and preserve the license. If it does not distribute the
modified copy, it has no publication obligation under this license.

### 27. Are recipients bound by the license?

A recipient that accepts the license receives its rights and is bound by its
terms. Acceptance occurs by using, copying, modifying, merging, publishing,
distributing, sublicensing, or selling the software. A recipient that does not
accept the license has no license from the Copyright Holder, although
mandatory copyright exceptions may still apply in a particular jurisdiction.

### 28. What happens to recipients when an upstream distributor breaches?

Section 10.7 provides that a recipient that accepts and complies with the
license retains its rights, provided it is not itself in breach. A recipient
that knew or reasonably should have known that the distribution was
unauthorized, or that its own use would violate Section 3, does not benefit
from that provision.

### 29. Are third-party components covered?

Third-Party Components are not licensed under MNC-2.0 except to the extent the
Copyright Holder has authority to include them. Their own licenses and notices
continue to apply. A Licensee may not use MNC-2.0 to impose obligations on a
third-party component beyond the Copyright Holder's rights.

### 30. May the license be applied to a project containing MIT-licensed code?

MNC-2.0 cannot replace the MIT License for third-party MIT-licensed code. The
project should keep the MIT notices and comply with the MIT terms for those
components. Whether a restriction can be added to a particular component
depends on the component's license and the facts; counsel should be consulted.
Applying MNC-2.0 only to original code owned by the project's copyright holder
is the safer structure.

### 31. May the license be used with GPL or other copyleft code?

Adding a use restriction to GPL-covered code is generally inconsistent with
the GPL's requirements. A project should not combine MNC-2.0 code with
GPL-covered code in a way that imposes additional restrictions on the GPL
code unless counsel confirms that the structure is permitted. Separate
programs, aggregation, and independent components raise different questions.

## Written authorization

### 32. How can permission to use Claude be obtained?

The Copyright Holder may grant permission only by a Written Authorization
that satisfies Section 8. The request should identify:

- the requesting person or entity;
- the software, version, release, or repository;
- the Claude product, model, API, client, or integration;
- the activities to be performed;
- the duration or expiration date;
- the persons or systems that will have access; and
- any data handling, confidentiality, reporting, or security conditions.

A request may be submitted through the contact method identified by the
Copyright Holder in the repository or website. The request is not
authorization. Use may not begin until the Copyright Holder issues a Written
Authorization covering that use.

### 33. Does a Claude subscription or Anthropic enterprise agreement count?

No. A commercial license, subscription, seat, or enterprise agreement with
Anthropic does not constitute a Written Authorization under MNC-2.0. It
addresses the Licensee's relationship with Anthropic, not the Copyright
Holder's permission to use the Software with Claude.

### 34. Does an email reply or issue comment count?

Only if it satisfies Section 8. It must be in writing, be signed or otherwise
authenticated by the Copyright Holder, identify the software and covered
Claude use, identify the permitted activities, and state any conditions or
duration. A statement that a request is "under consideration," a request for
more information, or a general comment is not authorization. A public
exception published by the Copyright Holder may be relied on if its terms are
met.

### 35. Is an authorization transferable to affiliates or contractors?

Unless the Written Authorization expressly says otherwise, it applies only to
the named person or entity and is not transferable to affiliates,
contractors, customers, or successors. The request should identify every
person or entity that needs to rely on it.

### 36. Can an authorization be revoked?

A Written Authorization may be revoked only as provided in the authorization
or by applicable law. The authorization should state whether it is revocable
and the circumstances of revocation. Expiration or revocation does not
retroactively validate use outside the authorization's scope.

### 37. Is there a public register of authorizations?

The Copyright Holder may maintain a public or private register. A register is
illustrative; it does not itself create or expand a permission. The absence of
an entry does not invalidate a valid Written Authorization issued by the
Copyright Holder.

## Enforcement

### 38. What happens if a Licensee uses the software with Claude without
authorization?

Any such use is a material breach. Rights terminate automatically to the
extent permitted by law. The Copyright Holder may seek injunctive relief,
damages, an accounting, disgorgement, and attorneys' fees to the extent
available. The license does not provide a cure period as of right.

### 39. Is there a 30-day cure period?

No. Version 1.1 provided a 30-day cure period for certain unintentional
breaches by non-excluded parties. Version 2.0 does not provide a cure period
as of right. The Copyright Holder may, in its discretion, reinstate a license
by a written instrument, but it is not obligated to do so. Any cure period
required by mandatory law is not waived.

### 40. What about security research?

Section 9.3 does not prohibit good-faith security research, vulnerability
testing, or academic analysis that does not use the Software with Claude. If
Claude is to be used in the research, a Written Authorization is required.

### 41. Does the Copyright Holder have to monitor use?

No. The Copyright Holder has no duty to monitor or investigate every use. A
failure to detect a violation is not a waiver, permission, or exception. The
Licensee bears the burden of verifying whether its tools invoke Claude.

### 42. What law governs the license?

The license does not include an express choice-of-law or forum-selection
clause. Applicable law will depend on the parties, the project, and the
jurisdiction. This is a drafting gap for many projects; counsel may add a
governing-law provision in a separate agreement or in a future version.

### 43. Is the Copyright Holder entitled to a penalty?

No. Section 10.6 states that the license does not authorize a penalty,
liquidated damages, or another remedy not otherwise authorized by applicable
law. The Copyright Holder may seek remedies available under copyright,
contract, or other law.

## Adoption and history

### 44. How does a project adopt MNC-2.0?

Copy `LICENSE` to the project root, replace the copyright placeholders, add
the SPDX identifier `LicenseRef-MIT-No-Claude-2.0` to source files or project
metadata, and include a short license notice in the README. Keep the full
license in every distribution. Record the license version in the project's
documentation. See the [compliance guide](COMPLIANCE.md).

### 45. May the license text be modified?

No Licensee may modify the text of the license. A modification is effective
only if made by the Copyright Holder and published as a new version. A project
may complete the copyright notice and apply the license to its software; that
is not a modification of the license terms.

### 46. Can a project use a future version automatically?

No. The Copyright Holder may publish future versions, but a copy distributed
under version 2.0 remains under version 2.0 unless the Copyright Holder and
the Licensee expressly agree otherwise in writing. A project that wants to
adopt a later version should update its license file and notices.

### 47. What is the relationship between 1.1 and 2.0?

They are distinct generations with different restriction models. Version 1.1
excludes Anthropic and its affiliates as parties. Version 2.0 permits every
party but prohibits use with Claude without written authorization. Version 1.1
copies remain governed by 1.1. New projects should choose deliberately
between the two models. The text of 1.1 is preserved in the
[version 1.1 archive](archive/1.1/LICENSE).

### 48. Why is version 2.0 called "MIT-No-Claude" if it applies to all Claude
use rather than only Anthropic?

The name identifies the project's history and its principal restriction: use
with Claude. Version 2.0 deliberately moves from excluding a company to
regulating a defined use. The name is not a statement that every activity of
Anthropic is prohibited or that any particular legal result follows from the
name. The operative terms are in the license text.

### 49. Is this FAQ legal advice?

No. This FAQ is an explanatory document. It does not modify the license and
does not create rights or obligations. The English text of `LICENSE` controls.
A project should obtain advice from qualified counsel for its particular
jurisdiction and use case.

### 50. Where can more information be found?

- [License (English)](LICENSE)
- [License (Chinese reference)](LICENSE.zh-CN.md)
- [Compliance guide](COMPLIANCE.md)
- [Exception policy](EXCEPTIONS.md)
- [Changelog](CHANGELOG.md)
- [Website](https://mnc.moespark.dev/)
