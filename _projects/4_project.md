---
layout: page
title: "Human-centred AI for Prehospital Trauma Care"
description: 
img: assets/img/project_contents/project_trauma_figure.png
importance: 4
category: work
related_publications: false
---

Injuries are a major cause of death and disability in Canada. In 2018, they cost Canadians [an estimated $29.4 billion, including $20.4 billion in direct health-care costs](https://parachute.ca/en/professional-resource/cost-of-injury-in-canada/costs-to-the-health-system-and-society). For seriously injured patients, the care provided before they reach the hospital is critical. This period can be prolonged in rural, remote, and northern communities, where patients may travel long distances to a trauma centre.

Paramedics work under intense time pressure, often with incomplete information. They must treat the patient, watch for signs of deterioration, and remember the details that the hospital team will need. Current practice relies largely on intermittent vital sign checks, early warning scores with fixed rules, and verbal handovers from memory. As a result, subtle signs of deterioration can be missed, and important information can be lost when the patient arrives at the hospital.

In this project, we are developing artificial intelligence (AI) tools that support paramedics from the scene of the injury to the hospital. The first is a continuous early warning system. Rather than relying on occasional measurements, our models combine continuous waveforms from patient monitors with vital signs, interventions, and patient demographics to estimate how a patient's risk changes over time. Our goal is to recognize deterioration earlier and to help identify which patients need specialized trauma care. We plan to compare these models with the scores used today and to assess whether they work equally well across sex, age, and rural and remote communities.

The second tool automates the clinical handover. We have built a working prototype that captures audio and video using a smartphone, processes the data on a computer designed to operate inside the ambulance, and generates a structured summary for the receiving hospital. Processing the data on board reduces the dependence on a network connection, which is important in remote areas. We have tested the prototype retrospectively using synthetic trauma scenarios, and the next step is to evaluate it in realistic simulations.

Technology only helps if it fits the way people work. We will therefore study how these tools affect paramedics' cognitive load, stress, and trust in AI, for providers of different genders and levels of experience. The tools are intended to support clinical judgement, not to replace it.

This research brings together engineers, trauma and critical care clinicians, human factors researchers, air and ground ambulance services, and industry. Our long-term goal is to move prehospital trauma care from reactive, memory-dependent workflows towards continuous, human-centred decision support, so that hospital teams are better prepared and patients receive the right care sooner, wherever they are injured.


<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/project_contents/project_trauma_figure.png" title="prehospital trauma project figure" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Our vision for prehospital trauma care: continuous risk prediction from patient monitoring data, and automated handover summaries that help the hospital team prepare. The signals, values, and risk curve are illustrative and do not come from a patient.
</div>
