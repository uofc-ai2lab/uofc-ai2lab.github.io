---
layout: page
title: "Responsible AI for Healthcare: Towards Health Equity"
description: 
img: assets/img/project_contents/project_responsible_ai_figure.png
importance: 5
category: work
related_publications: true
---

Artificial intelligence (AI) has the potential to improve how diseases are diagnosed, monitored, and treated. However, AI models learn from data, and healthcare data do not always represent all patients equally. As a result, a model that is accurate on average may be less reliable for some groups, which can reinforce existing health inequalities. In this project, led by Dr. Mariana Bento, we study how to develop and evaluate healthcare AI that works well for everyone.

The first step is to measure the problem. In brain imaging, [we studied how the sex of the subjects used for training affects brain age prediction models](https://arxiv.org/abs/2310.11577), and found that performance varied across sex-specific subgroups. [A follow-up study](https://doi.org/10.3389/fncom.2024.1452457) used explainable AI to identify the brain regions that a model relies on to differentiate between female and male brains. Understanding these differences helps us develop models that perform consistently across patients.

The next step is to reduce bias. Mitigation methods can be applied to the data, to the model during training, or to its predictions. [We compared these strategies across three clinical tasks](https://doi.org/10.2139/ssrn.5247731): breast cancer diagnosis, stroke prediction, and Alzheimer's disease detection. No single method was best for every task, and in many cases improvements in fairness came at the expense of accuracy. Combining several methods did not consistently lead to better results. These findings show that fairness must be evaluated for each application, together with accuracy. To support this, we developed [FairHealthGrid](https://aisel.aisnet.org/amcis2025/intelfuture/intelfuture/46/), a framework that maps the trade-off between accuracy and fairness to help users compare and select models, and [callmefair](https://github.com/enemy537/callmefair), an open-source tool for bias mitigation.

Technology alone cannot solve health inequality. Deciding what is fair, who is responsible when an AI model makes a mistake, and how patient data should be used requires many perspectives. Our work therefore brings together researchers from engineering, computer science, medicine, ethics, philosophy, law, education, and communication. As part of this effort, [we reviewed the key concepts, challenges, and guidelines for trustworthy and responsible AI](https://arxiv.org/abs/2408.15550), and [studied how algorithmic discrimination has been reported in healthcare](https://doi.org/10.1145/3786156.3788579).

Building on this foundation, the team is working on best practices for the collection and use of human data, on the standards and regulations needed to deploy AI responsibly, and on an educational tool to promote public trust. This work is supported by the [New Frontiers in Research Fund](https://sshrc-crsh.canada.ca/funding-financement/nfrf-fnfr/exploration/2024/award_recipients-titulaires_subvention-eng.aspx). Our long-term goal is for healthcare AI to reduce health inequalities rather than widen them.


<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/project_contents/project_responsible_ai_figure.png" title="responsible AI project figure" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    We assess whether healthcare AI models work equally well across patient groups, reduce bias while considering accuracy and fairness together, and share guidelines, tools, and educational resources. The charts are illustrative and do not show study results.
</div>
