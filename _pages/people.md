---
layout: page
title: People
permalink: /people/
nav: true
nav_order: 5
hide_title: true
display_categories:
  - Research Staff
  - Postdoctoral Fellows
  - PhD Students
  - MSc Students
---

<!-- Do not use the class "grid" here: the theme runs Masonry on it, which breaks this layout -->
<div class="members-page">
  {% for category in page.display_categories %}
    {% assign categorized_people = site.people | where: "category", category | sort: "lastname" %}
    <section class="members-group">
      <h2>{{ category }}</h2>
      <div class="members-list">
        {% for person in categorized_people %}
          {% if person.show %}
            {% include people.liquid %}
          {% endif %}
        {% endfor %}
      </div>
    </section>
  {% endfor %}
</div>
