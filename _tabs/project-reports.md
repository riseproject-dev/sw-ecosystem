---
title: Project Reports
icon: fas fa-file-lines
order: 2
permalink: /project-reports/
---

Per-project RISC-V support status assessments for upstream open-source projects.
Use the site search for full-text results, or browse the reports alphabetically below.

<div class="report-directory">
{% assign reports = site.pages | sort: "title" %}
{% for report in reports %}
  {% if report.path contains "project-reports/" %}
  <a class="report-card" href="{{ report.url | relative_url }}">
    <span>{{ report.title }}</span>
    {% if report.color %}<small class="readiness readiness-{{ report.color }}">{{ report.color }}</small>{% endif %}
  </a>
  {% endif %}
{% endfor %}
</div>
