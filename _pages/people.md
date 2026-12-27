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

<!-- Uses the same layout and styles (alumni-*) as the Alumni page -->
<div class="alumni-page people-page">

  <aside class="alumni-sidebar" role="tablist" aria-label="People categories">
    {% for category in page.display_categories %}
      {% assign slug = category | slugify %}
      <button type="button" class="alumni-tab{% if forloop.first %} active{% endif %}" role="tab" id="tab-{{ slug }}" aria-controls="panel-{{ slug }}" aria-selected="{% if forloop.first %}true{% else %}false{% endif %}" data-category="{{ slug }}">{{ category }}</button>
    {% endfor %}
  </aside>

  <div class="alumni-content">
    {% for category in page.display_categories %}
      {% assign slug = category | slugify %}
      {% assign categorized_people = site.people | where: "category", category | sort: "lastname" %}

      <section class="alumni-category-panel{% if forloop.first %} active{% endif %}" role="tabpanel" id="panel-{{ slug }}" aria-labelledby="tab-{{ slug }}" data-category="{{ slug }}">
        <h2>{{ category }}</h2>

        <div class="alumni-list">
          {% for person in categorized_people %}
            {% if person.show %}
              {% include people.liquid %}
            {% endif %}
          {% endfor %}
        </div>
      </section>
    {% endfor %}
  </div>

</div>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const tabs = document.querySelectorAll(".alumni-tab");
    const panels = document.querySelectorAll(".alumni-category-panel");

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const category = this.dataset.category;

        tabs.forEach(function (item) {
          item.classList.remove("active");
          item.setAttribute("aria-selected", "false");
        });

        panels.forEach(function (panel) {
          panel.classList.remove("active");
        });

        this.classList.add("active");
        this.setAttribute("aria-selected", "true");

        const selectedPanel = document.querySelector(
          '.alumni-category-panel[data-category="' + category + '"]'
        );

        if (selectedPanel) {
          selectedPanel.classList.add("active");
        }
      });
    });
  });
</script>
