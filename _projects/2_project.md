---
layout: page
title: "Voxel-level Brain Age Prediction: From Regional Brain Ageing to Self-supervised Learning"
description: 
img: assets/img/project_contents/project01_figure_1.png
importance: 1
category: work
related_publications: true
---

Brain ageing is a regional phenomenon. Some regions of the brain change earlier or faster than others, and neurological disorders, such as Alzheimer's disease, can alter this pattern. Most brain age prediction models, however, summarize an entire magnetic resonance (MR) image with a single global index, which lacks the spatial specificity to show where in the brain these changes are happening.

In this project, we developed a deep learning model that predicts an age for every voxel, the small 3D units that make up an MR image. [The model](https://doi.org/10.59275/j.melba.2024-4dg2) learns three tasks together from T1-weighted images: voxel-level brain age prediction, global brain age prediction, and segmentation of grey matter, white matter, and cerebrospinal fluid. Learning these tasks jointly produced more accurate results than predicting voxel-level brain age alone. On held-out healthy adults, the model achieved an average voxel-level error of 5.3 years, compared with 8.8 years for an earlier voxel-level method.

The resulting maps highlight the regions of the brain that look older or younger than expected. In a small group of subjects with Alzheimer's disease, all the regions we analyzed looked older than expected on average, with the largest differences in the ventricles and caudate. These findings need to be confirmed in larger and longitudinal studies, but they illustrate the potential of voxel-level brain age as a spatially resolved biomarker.

We then asked whether a model that has learned how the brain ages has also learned features that are useful for other neuroimaging tasks. Expert annotations of brain MR images are slow and costly to obtain, whereas a subject's age is usually recorded with the scan. This makes voxel-level brain age prediction a practical, domain-specific pretext task for self-supervised learning. Using a dataset of 1,710 scans balanced across age and sex, [we pretrained a model on this task](https://doi.org/10.1007/978-3-032-05325-1_28) and fine-tuned it to segment brain structures. With 52 or fewer labelled training scans, it outperformed a model trained from scratch, including on scans from a separate dataset not used in training.

Most recently, [we combined voxel-level brain age prediction with image inpainting](https://arxiv.org/abs/2609.30708), a general pretext task in which the model fills in missing parts of an image. With only 10 labelled scans, the combined approach improved the Dice score from 0.22 to 0.29 for stroke lesion segmentation, and from 0.19 to 0.25 for cortical structure segmentation, compared with training from scratch. Gains were smaller and less consistent for multiple sclerosis lesions, and they generally shrink as more labelled data become available.

Together, these studies suggest that brain ageing is both a source of regional biomarkers and a useful training signal for neuroimaging models. Our goal is to build on these features to develop models that adapt to new clinical tasks where annotated data are scarce.

The source code is publicly available for [voxel-level brain age prediction](https://github.com/nehagianchandani/Voxel-level-brain-age-prediction), [brain age as a pretext task](https://github.com/TasneemN/BrainAgePrediction_asPretextTask), and [combined pretext tasks](https://github.com/TasneemN/Combining-General-and-Domain-Specific-Pretext-Tasks-for-Brain-MR-Image-Segmentation).


<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/project_contents/project01_figure_1.png" title="project 01 figure" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    A model first learns to predict brain age at every voxel, and the learned features are then reused for new tasks with few labels. Colour overlays are illustrative, not patient results. Brain image: MNI ICBM152 template.
</div>
