# Compliance Guide — MIT-No-Claude License 2.0 (MNC-2.0)

This guide explains how to apply and comply with the MIT-No-Claude License 2.0.
It is a practical checklist, not legal advice, and it does not modify the
license. The English text of `LICENSE` controls. Version 2.0 is a draft
specification; obtain advice from qualified counsel for a particular project
or jurisdiction.

## 1. At a glance

| Requirement or issue | Where it appears | What to do |
|---|---|---|
| Include the copyright notice, full license, and notices | Sections 5.1, 5.2 | Keep `LICENSE` in the repository and every release artifact; do not strip notices |
| Identify substantial modifications | Section 5.1(d) | Keep a changelog or per-file modification notice |
| Inform recipients of the Claude restriction | Section 5.1(e) | Include a README or NOTICE statement; link to the license |
| Pass the license to recipients | Sections 5.1(b), 5.3, 6.2 | Include the license in every redistribution; do not add conflicting terms |
| Public hosting is permitted | Section 5.4 | A public repository or website is allowed if the distribution conditions are met |
| No Use with Claude without authorization | Section 3 | Inventory tools; confirm that the specific mode does not invoke Claude; obtain a Written Authorization if it does |
| Cover third-party integrations | Sections 1.3, 1.6, 3.3, 3.4 | Check the actual model or routing behind the tool; branding alone is not conclusive |
| Other AI systems are permitted | Sections 1.13, 4.1, 4.2 | Use non-Claude AI; do not use Claude for any part of the processing |
| No use with Claude by service providers | Sections 3.1, 3.4, 3.6 | Include the restriction in supplier and contractor instructions; verify the tool |
| Written authorization | Section 8 | Use the process in `EXCEPTIONS.md`; do not begin until it is issued |
| Termination and reinstatement | Section 10 | Material breach terminates rights automatically; reinstatement must be in writing |
| Compliant downstream recipients | Section 10.7 | Keep the license with the distribution; recipients that comply retain their rights |
| Draft status | Preamble, Section 15 | Record that the project uses the 2.0 draft and review counsel advice before reliance |

## 2. Roles and definitions

**Copyright Holder.** The person or entity named in the copyright notice and
any other owner of the software. It is the only party that may issue a
Written Authorization under Section 8.

**Licensee.** Any person or entity that obtains the software or exercises a
right under the license. A Licensee may be an individual, company, research
group, public body, contractor, or service provider.

**Use with Claude.** Any direct or indirect access to, submission to,
processing by, or other use of the software with Claude. It includes passing
the software to Claude for analysis, code generation, debugging,
modification, translation, documentation, testing, training, fine-tuning,
evaluation, benchmarking, embeddings, or synthetic data, including through an
agent, API, IDE extension, browser extension, or third-party integration.

**Other AI System.** An AI system that is not Claude with respect to the
relevant processing. A mixed tool is an Other AI System only for processing
that does not invoke Claude.

**Third-Party Components.** Materials owned by someone other than the
Copyright Holder and subject to a separate license. They remain under that
license.

## 3. Maintainer checklist

When a project adopts MNC-2.0:

1. Copy `LICENSE` into the repository root. Replace `<YEAR>` and
   `<COPYRIGHT HOLDER>` with the project's information.
2. Add the SPDX identifier to source files or project metadata:

   ```text
   SPDX-License-Identifier: LicenseRef-MIT-No-Claude-2.0
   ```

3. Add a license statement to the README:

   ```text
   This project is licensed under the MIT-No-Claude License 2.0
   (LicenseRef-MIT-No-Claude-2.0). Commercial use, modification, and
   redistribution are permitted. Use with Claude requires prior written
   authorization from the Copyright Holder.
   ```

4. Add a `NOTICE` file if the project includes third-party material, has
   multiple copyright holders, or wants to record modification history in a
   single place.
5. Keep the full license in every distribution: source archive, binary
   archive, package, container image, documentation bundle, model release, and
   dataset release.
6. Identify substantial modifications. Use a changelog, NOTICE file, or
   per-file notice.
7. If the project distributes models, weights, datasets, benchmarks, or
   evaluation materials, include the license and a model card, dataset card,
   or documentation statement that identifies the source and states the Claude
   restriction.
8. Do not describe the project as "open source," "OSI-approved," "MIT
   licensed," or "unrestricted." Use "source-available" and state the license
   version.
9. Record the license version in the repository, release metadata, and
   website. Do not silently replace version 2.0 with a later version.
10. Check compatibility with third-party components before applying MNC-2.0
    to a combined work. Keep third-party notices and comply with their
    licenses.

## 4. Redistributor checklist

A redistributor of the software or a derivative work should:

- keep the copyright notice, the complete license, and all attribution and
  disclaimer notices;
- identify substantial modifications;
- ensure recipients are informed of the restriction in Section 3;
- include the license or a working link in the distribution;
- not add terms that restrict the rights granted by MNC-2.0, authorize Claude
  use, or remove the restriction;
- not remove or misrepresent notices;
- satisfy the licenses of any third-party components; and
- not state that the project is MIT-licensed, open source, OSI-approved, or
  unrestricted.

A public repository or website is permitted under Section 5.4 if the
distribution conditions are met. Public availability does not grant
permission to use the software with Claude.

If a redistributor receives the software from a source other than the
Copyright Holder, it should confirm that the upstream distributor was
authorized to distribute. A recipient that knew or reasonably should have
known of an unauthorized distribution does not benefit from Section 10.7.

## 5. Using AI tools and third-party integrations

### 5.1 Default position

The default position is that the software may not be processed by Claude
unless a Written Authorization has been issued. The absence of a Claude label
does not establish that a tool is permissible. A Licensee must identify the
model or routing behind the tool for the specific use.

### 5.2 Tool verification procedure

For each project that may use AI tools:

1. **Inventory the tools.** List every assistant, IDE extension, browser
   extension, agent, API, CI service, and vendor platform that may receive
   project content.
2. **Identify the model.** Determine which model or routing is used for the
   specific operation. Check the provider's model list, routing
   documentation, and feature-level settings.
3. **Prefer explicit controls.** Where available, select non-Claude models,
   disable Claude-backed features, disable automatic indexing, or use a
   local/self-hosted model with verifiable weights.
4. **Ask the provider in writing.** Request confirmation that the specified
   tool, mode, or feature does not use Claude. Retain the response with the
   project records.
5. **Record the result.** Record the tool, version, model, settings, date,
   and verification source. Re-verify after a material provider change.
6. **Include suppliers.** Require contractors, outsourced developers, and
   service providers to follow the same restriction. A service provider's own
   terms do not override MNC-2.0.
7. **Review on change.** Re-run the inventory when the project adds a tool,
   changes model settings, or adopts a new provider.

### 5.3 Mixed tools

A tool that can invoke Claude and other models is permitted only for
processing that does not invoke Claude. If the tool routes a request to
Claude, the use is Use with Claude even if the tool also offers non-Claude
models. The provider's statement that it is "AI-agnostic" or "multi-model" is
not sufficient where Claude is in fact used.

### 5.4 Permitted use of other AI

Use with ChatGPT, Gemini, local models, or another system that is not Claude
is permitted under Section 4, provided that the specific operation does not
invoke Claude. Such use remains subject to the license's redistribution
requirements for derivative works and to any third-party terms.

### 5.5 Do not treat detection as adjudication

An automated scanner, log entry, pattern match, or provider report may be
useful evidence, but it is not by itself a legal determination that a
Licensee used Claude. Before alleging a violation, verify the evidence,
confirm the specific tool and model, assess whether the activity involved
the software, and determine whether a Written Authorization covered it.
Record the evidence in a way that preserves its integrity.

## 6. Models, datasets, and benchmarks

When a project distributes models, model weights, datasets, benchmarks, or
evaluation materials:

- include the license and the applicable notices;
- retain a model card, dataset card, or documentation statement identifying
  the source and stating the Claude restriction;
- record the license version used by the release;
- do not use Claude to generate, analyze, fine-tune, distill, evaluate, or
  benchmark the material;
- if the material was trained on the software, treat the output as a
  Derivative Work to the extent required by the license and by applicable
  law; and
- keep third-party data and model licenses intact.

The license does not require a Licensee to publish models, weights, or
datasets that it keeps private. The distribution conditions apply when the
material is redistributed.

## 7. Written authorization workflow

The Copyright Holder controls the process. A project that wants to permit
Claude use should:

1. identify the exact software, version, commit, or release;
2. identify the Claude product, model, API, client, or integration;
3. describe the intended activities and data flows;
4. identify the persons, teams, or systems that will have access;
5. specify the duration, revocation terms, and security or confidentiality
   conditions;
6. submit the request through the contact method published by the Copyright
   Holder;
7. wait for a Written Authorization that satisfies Section 8; and
8. retain the authorization and comply with its conditions.

A request is not permission. A meeting, negotiation, issue comment, or
statement that a request is "under consideration" is not permission. An
Anthropic subscription or enterprise agreement is not a Written
Authorization under MNC-2.0.

The grant should identify the authorized person or entity, the software, the
Claude product, the permitted activities, the duration, and any conditions.
See `EXCEPTIONS.md` and `EXCEPTION-GRANT-TEMPLATE.md`.

## 8. Violation handling

The following levels are internal project-management categories. They are not
legal conclusions, statutory categories, or automatic measures of damages.

| Level | Example | Initial handling |
|---|---|---|
| Level 1 | A small amount of project content is submitted to Claude and the action is promptly stopped | Verify the facts; request cessation; assess whether a Written Authorization exists; record the event |
| Level 2 | A complete project, substantial portion, or release artifact is provided to Claude | Treat as a serious review matter; preserve evidence; review distribution chain and affected releases |
| Level 3 | Claude is integrated into a development workflow, CI pipeline, agent, or product | Treat as a serious review matter; assess scope, persistence, and downstream distributions |
| Level 4 | A Licensee knowingly uses an intermediary, account, relay, or false identity to evade the restriction | Treat as a serious review matter; assess whether a pattern or other violations exist |

### 8.1 Response process

1. **Receive and record.** Record the report, date, source, and known facts.
   Do not publicly accuse a person or organization based on an unverified
   automated detection.
2. **Preserve evidence.** Retain relevant messages, logs, tool settings,
   provider documentation, repository history, and release artifacts in a
   manner appropriate to the project's privacy and legal obligations.
3. **Identify the software.** Confirm that the material at issue is the
   software, a Substantial Portion, or a Derivative Work covered by the
   license.
4. **Identify the Claude use.** Confirm which Claude product, model, API,
   client, or integration was used and which activity occurred.
5. **Check for authorization.** Determine whether a valid Written
   Authorization covered the specific software, Claude product, person, and
   activity.
6. **Assess materiality and scale.** Consider whether the use was direct or
   indirect, whether it continues, whether releases were distributed, and
   whether other recipients are affected.
7. **Notify if appropriate.** The Copyright Holder may send a notice under
   Section 10.4. A notice is not a condition of termination for a direct Use
   with Claude.
8. **Evaluate remedies.** Consider cessation, removal of affected releases,
   corrective notices, or claims for available remedies. Do not impose a
   penalty that is not authorized by law.
9. **Document the decision.** Record the findings, the legal advice obtained,
   the action taken, and the reasons.
10. **Review controls.** Update tool policies, supplier instructions, and
    release checks to prevent recurrence.

### 8.2 Caution against unverified automated findings

A scanner may produce false positives, identify a non-Claude model, or flag
content that was never sent to Claude. Automated detection is not a substitute
for factual verification, authorization review, or legal advice. A public
accusation based on an unverified finding can cause reputational and legal
harm to the project and to individuals.

### 8.3 No penalty by notice

Section 10.6 does not authorize a penalty or liquidated damages merely by
unilateral notice. Any remedy must be available under applicable law or a
separate written agreement.

## 9. Public distribution and downstream recipients

- A public repository, website, package registry, or container image is
  permitted if it carries the required notices and license.
- Public availability does not grant permission to use the software with
  Claude. A recipient cannot infer permission from the fact that a repository
  is public.
- A recipient that accepts and complies with the license retains its rights
  under Section 10.7, provided it is not in breach and did not know or
  reasonably should not have known of an unauthorized distribution.
- A distributor should include the license with every release and should not
  rely solely on a link that may disappear.
- A distributor should not describe the project as open source, OSI-approved,
  MIT-licensed, or unrestricted.

## 10. Records and periodic review

Keep the following records for each project that adopts MNC-2.0:

- the license version and a copy of the license text;
- the project's copyright notice and NOTICE file;
- a list of third-party components and their licenses;
- an inventory of AI tools and models used in development;
- the verification source and date for each tool;
- any Written Authorizations and their conditions;
- a changelog or modification register; and
- records of release artifacts and distribution channels.

Review the inventory and notices at least:

- before a major release;
- after a material provider or tool change;
- after an acquisition, merger, or change of Control;
- after a reported violation; and
- when the Copyright Holder publishes a new license version.

## 11. Issues for counsel

Before relying on the license for a commercial project, counsel should review
at least:

- whether a use restriction is enforceable as a license condition,
  contractual term, or both in the relevant jurisdiction;
- whether the license's formation and acceptance mechanism is adequate;
- the treatment of third-party components and license compatibility;
- the law governing the license and the forum for disputes;
- the scope of "Software," "Substantial Portion," and "Derivative Work" for
  the particular project;
- the treatment of model outputs, weights, datasets, and prompts;
- data protection, export control, consumer, employment, and competition law
  issues; and
- whether a separate governing-law, dispute-resolution, or contribution
  agreement is needed.

The project does not provide legal advice, and this guide does not create an
attorney-client relationship.

## 12. Quick release checklist

- [ ] License copied and copyright placeholders completed.
- [ ] SPDX identifier added.
- [ ] README license notice added.
- [ ] NOTICE and third-party notices reviewed.
- [ ] Full license included in source, binary, container, package, model, and
      dataset artifacts.
- [ ] Substantial modifications identified.
- [ ] AI tool inventory current; the selected model or routing verified as
      non-Claude.
- [ ] Service providers and contractors instructed.
- [ ] Any Written Authorization on file and within its scope.
- [ ] License version recorded.
- [ ] Public description does not claim open source or OSI approval.
- [ ] Model, dataset, or benchmark cards state the source and restriction.

## 13. Resources

- [License (English)](LICENSE)
- [License (Chinese reference)](LICENSE.zh-CN.md)
- [FAQ](FAQ.md)
- [Exception policy](EXCEPTIONS.md)
- [Exception grant template](EXCEPTION-GRANT-TEMPLATE.md)
- [Changelog](CHANGELOG.md)
- [Website](https://mnc.moespark.dev/)
