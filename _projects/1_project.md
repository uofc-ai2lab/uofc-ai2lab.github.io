---
layout: page
title: "Faster and Smarter MRI for Glioblastoma Monitoring"
description: 
img: assets/img/project_contents/project_glioblastoma_figure.png
importance: 3
category: work
related_publications: true
---

Glioblastoma is the most common and aggressive malignant primary brain tumour in adults, with a median survival of approximately 15 months. Because the disease progresses quickly, patients need frequent magnetic resonance imaging (MRI) exams, typically every two to three months, to track the tumour and its response to treatment. However, access to MRI is limited, scans are long, and expert interpretation takes time. The current standard for assessing tumour response also relies on two-dimensional measurements of tumour diameter, which vary between readers and do not fully capture how a tumour grows.

Patients who are monitored over time accumulate a rich history of previous scans and radiology reports. Most deep learning models ignore this history and analyze each exam in isolation. In this project, we develop models that use this information to make MRI exams faster and their analysis more accurate.

The first part of the project focuses on accelerating MRI. Scans can be shortened by acquiring less data, but the images must then be reconstructed from incomplete measurements. [We proposed using a subject's previous scan to improve the reconstruction of a follow-up scan](https://doi.org/10.1109/JSTSP.2020.3001525). In a proof-of-concept study with presumed healthy subjects, images reconstructed at 20-fold acceleration with this approach were comparable to images reconstructed at 10-fold acceleration without it. [We later extended the method](https://arxiv.org/abs/2507.21349) with faster, deep-learning-based alignment of the two scans and a transformer-based enhancement network, which improved image quality and the accuracy of subsequent brain segmentation. We are now extending this approach to also use radiology reports, which provide clinical context that can further guide the reconstruction. We will evaluate it in patients with brain tumours, where it is essential that real changes between scans are preserved.

The second part focuses on automated tumour segmentation, which measures the tumour and its components in three dimensions. [We developed a model that combines MRI with text reports](https://papers.miccai.org/miccai-2026-sat/MLCN_2026_031.html), which describe features such as the location and appearance of the tumour. On a public dataset, it achieved an average Dice score of 87.9%, compared with 85.3% for an earlier text-guided model and 84.1% for a widely used image-only method. We aim to build on this work by also learning from a patient's previous scans.

This research brings together engineers, radiologists, and oncologists at the University of Calgary. Our long-term goal is to shorten MRI exams, reduce the time experts spend on manual annotation, and provide more precise estimates of tumour growth to support timely treatment decisions. Although we focus on glioblastoma, the same ideas could benefit other patients who need regular follow-up imaging.

The source code for our [MRI reconstruction method](https://github.com/amirshamaei/longitudinal-mri-deep-recon) is publicly available.


<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/project_contents/project_glioblastoma_figure.png" title="glioblastoma project figure" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Our vision for glioblastoma monitoring: previous scans and radiology reports help both to reconstruct faster MRI exams and to map the tumour in 3D. Images are illustrative, with simulated tumours added to the MNI ICBM152 template, and are not patient scans.
</div>
