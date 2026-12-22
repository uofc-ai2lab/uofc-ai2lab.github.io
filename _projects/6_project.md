---
layout: page
title: "Responsible AI for Stroke Lesion Segmentation and Outcome Prediction"
description: 
img: assets/img/project_contents/project_stroke_figure.png
importance: 2
category: work
related_publications: true
---

Stroke is a leading cause of death and long-term disability worldwide. Endovascular thrombectomy, a procedure that removes the clot blocking a major artery in the brain, has transformed the treatment of severe ischemic stroke, yet around half of treated patients do not regain functional independence. In this project, we develop and rigorously test artificial intelligence (AI) models that locate stroke lesions on brain images and estimate how well patients will recover.

Lesion segmentation measures the location and extent of brain injury, but outlining lesions by hand is slow and requires expert knowledge. To reduce the need for manual annotations, [we pretrain segmentation models](https://arxiv.org/abs/2609.30708) on brain magnetic resonance (MR) images from healthy subjects, combining voxel-level brain age prediction with image inpainting, and then fine-tune them to segment stroke lesions. This approach gave the most accurate segmentations when few labelled scans were available, and its advantage became minimal beyond approximately 200 labelled scans.

For outcome prediction, we asked whether adding computed tomography (CT) images to clinical data, such as age, stroke severity, and time to treatment, improves the prediction of functional independence 90 days after thrombectomy. Many studies report such gains, but often on small test sets. Using data from the multi-centre ESCAPE-NA1 trial, we tested our models on more than 600 patients from 30 centres that were not used for training. [Deep learning models that combined images and clinical data matched, but did not exceed, a simple logistic regression model that used clinical data alone](https://proceedings.mlr.press/v315/abouyoussef26a.html).

Our follow-up work examined why. Explainability maps showed that the models did not focus on the stroke lesion. Instead, they tended to highlight patterns consistent with brain atrophy, which may reflect brain health before the stroke. Pretraining the models on a simpler, stroke-related task improved them, but only to the level of logistic regression. These findings show that accuracy alone does not tell us whether a model is using the images in a meaningful way. They also point to next steps, such as pretraining on lesion segmentation and letting clinical information guide how image features are extracted.

AI models for stroke care must also be trustworthy and fair. In [a review of responsible AI for acute stroke management](https://doi.org/10.1161/STROKEAHA.126.053795), we found that explanations are rarely formally tested and that fairness evaluation remains uncommon. None of the fairness studies we reviewed examined socioeconomic status. We are therefore interested in how social determinants of health contribute to differences in stroke recovery, and in ensuring that prediction models work well for all patients.

Our long-term goal is to develop stroke models that generalize across hospitals, can be explained to clinicians, and perform equitably, so that patients who need additional support can be identified early.

The source code is publicly available for [lesion segmentation](https://github.com/TasneemN/Combining-General-and-Domain-Specific-Pretext-Tasks-for-Brain-MR-Image-Segmentation), [outcome prediction](https://github.com/zeyad-kay/multimodal_mrs_prediction), and our [follow-up analysis](https://github.com/zeyad-kay/ai_in_stroke_pitfalls_and_soln).


<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/project_contents/project_stroke_figure.png" title="stroke project figure" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    We segment stroke lesions on brain images and predict functional outcome 90 days after treatment, with generalizability, explainability, and fairness as shared requirements. The dashed arrow marks a future direction. Brain images are illustrative, based on the MNI ICBM152 template, and are not patient scans.
</div>
