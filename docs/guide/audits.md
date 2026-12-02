# Audit what was built

An [audit](glossary.md#audit) is a check of finished work by someone who did not build it. It is an item that names what it checked against (decisions,
requirements, specifications, approved designs), holds the findings and the evidence, and ends with a verdict.

## Record one

An audit starts `in-progress`, dated with today in `auditedOn`. Link it to each thing it checks with `audits`, and to the todo that asked for it with `fulfils`.

```sh
naima new audits "Export audit"
naima link audits/export-audit audits decisions/exports-keep-alpha-channel
naima link audits/export-audit audits specs/export-format-v2
naima link audits/export-audit fulfils todos/audit-export
```

Its page has three sections: what was checked, the findings, and the verdict in a few sentences. Each finding says what was expected, what was found, and the
evidence. Put a longer report in as an attachment with `naima attach <audit> <file> --own`.

## Conclude it

Set the verdict and conclude in one step:

```sh
naima set audits/export-audit verdict=fail status=concluded
```

- `pass` means the work matches what was decided.
- `pass-with-findings` means it matches in substance, and the findings name what is left to fix.
- `fail` means it does not match, and the findings say where.

Naima refuses to conclude an audit without a verdict, and `naima check` reports one that was concluded without it anyway.

An audit fixes nothing itself. Each finding that needs work becomes a bug or a todo, linked to the audit with `relates-to`. A later audit of the same work is a
new item linked to the earlier one with `supersedes`; set the earlier one to `superseded`.

Fields, statuses and the check are in the [reference](../reference/reference.md), under the planning plugin.
