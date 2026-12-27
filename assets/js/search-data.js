// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-directors",
          title: "Directors",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/directors/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-people",
          title: "People",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-alumni",
          title: "Alumni",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/alumni/";
          },
        },{id: "nav-collaborators",
          title: "Collaborators",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/collaborators.html";
          },
        },{id: "nav-contact",
          title: "Contact",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/contactus/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2025/03/26/plotly.html";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/12/04/photo-gallery.html";
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/05/01/tabs.html";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/04/29/typograms.html";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/04/28/post-citation.html";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/04/15/pseudocode.html";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/01/27/code-diff.html";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/01/27/advanced-images.html";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/01/27/vega-lite.html";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/01/26/geojson-map.html";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/01/26/echarts.html";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/01/26/chartjs.html";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/12/12/tikzjax.html";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/07/12/post-bibliography.html";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/07/04/jupyter-notebook.html";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/05/12/custom-blockquotes.html";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/04/25/sidebar-table-of-contents.html";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/04/25/audios.html";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/04/24/videos.html";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/03/20/tables.html";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/03/20/table-of-contents.html";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/external-services/2022/12/10/giscus-comments.html";
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/2021/07/04/diagrams.html";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/2021/05/22/distill.html";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/external-services/2020/09/28/twitter.html";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/external-services/2015/10/20/disqus-comments.html";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2015/10/20/math.html";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2015/07/15/code.html";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2015/05/15/images.html";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2015/03/15/formatting-and-links.html";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather.html";
            },},{id: "news-harshal-patel-and-maheen-hossain-receive-alberta-innovates-summer-research-studentships",
          title: 'Harshal Patel and Maheen Hossain receive Alberta Innovates Summer Research Studentships',
          description: "Congratulations to Harshal Patel and Maheen Hossain on getting the Alberta Innovates Summer Research Studentship! Welcome to our team this summer!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2021-03-01_harshal-patel-and-maheen-hossain-receive-alberta-innovates-summer-research-studentships.html";
            },},{id: "news-lucas-on-receives-nserc-usra-award",
          title: 'Lucas on receives NSERC USRA award',
          description: "Congratulations to Lucas on getting an NSERC USRA award! We are happy to have Lucas on our team this summer!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2021-03-01_lucas-ion-receives-nserc-usra-award.html";
            },},{id: "news-dr-souza-receives-first-nserc-discovery-grant",
          title: 'Dr. Souza receives first NSERC Discovery Grant',
          description: "Congratulations to Dr. Souza on getting his first NSERC Discovery Grant!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2021-04-01_dr-souza-receives-first-nserc-discovery-grant.html";
            },},{id: "news-dr-souza-receives-hbi-early-mid-career-research-support-fund",
          title: 'Dr. Souza receives HBI Early/Mid-Career Research Support Fund',
          description: "Congratulations to Dr. Souza on receiving the HBI Early/Mid-Career (E/MC) Research Support Fund!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2021-04-01_dr-souza-receives-hbi-early-mid-career-research-support-fund.html";
            },},{id: "news-youssef-beauferris-receives-alberta-graduate-excellence-scholarship",
          title: 'Youssef Beauferris receives Alberta Graduate Excellence Scholarship',
          description: "Congratulations to Youssef Beauferris on getting the Alberta Graduate Excellence Scholarships award!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2021-04-01_youssef-beauferris-receives-alberta-graduate-excellence-scholarship.html";
            },},{id: "news-youssef-beauferris-receives-conp-scholar-award",
          title: 'Youssef Beauferris receives CONP scholar award',
          description: "Congratulations to Youssef Beauferris on getting the CONP scholar award!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2021-04-01_youssef-beauferris-receives-conp-scholar-award.html";
            },},{id: "news-mike-lasby-receives-elizabeth-cannon-scholarship",
          title: 'Mike Lasby receives Elizabeth Cannon scholarship',
          description: "Congratulations to Mike Lasby on getting the Elizabeth Cannon scholarship on entrepreneurial thinking!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2021-05-01_mike-lasby-receives-elizabeth-cannon-scholarship.html";
            },},{id: "news-rodrigo-berto-and-neha-gianchandani-receive-brain-create-scholarships",
          title: 'Rodrigo Berto and Neha Gianchandani receive BRAIN CREATE scholarships',
          description: "Congratulations to Rodrigo Berto and Neha Gianchandani on getting BRAIN CREATE scholarships!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2021-06-01_rodrigo-berto-and-neha-gianchandani-receive-brain-create-scholarships.html";
            },},{id: "news-wallace-paper-accepted-at-mrm",
          title: 'Wallace paper accepted at MRM',
          description: "Congratulations to Wallace from the VIL lab. His paper on extraction of a vascular function for a fully automated dynamic contrast-enhanced MR brain image processing pipeline was accepted at MRM.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2021-09-01_wallace-paper-accepted-at-mrm.html";
            },},{id: "news-neha-receives-alberta-innovates-graduate-student-scholarship",
          title: 'Neha receives Alberta Innovates Graduate Student Scholarship',
          description: "Congratulations to Neha on getting the 2021 Alberta Innovates Graduate Student Scholarship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2021-10-01_neha-receives-alberta-innovates-graduate-student-scholarship.html";
            },},{id: "news-ai2lab-open-science-initiative-featured-by-hotchkiss-brain-institute",
          title: 'AI2Lab open science initiative featured by Hotchkiss Brain Institute',
          description: "Our lab open science initiative was featured by the Hotchkiss Brain Institute in University of Calgary news!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2021-11-01_ai2lab-open-science-initiative-featured-by-hotchkiss-brain-institute.html";
            },},{id: "news-neha-receives-manipal-university-jaipur-gold-medal",
          title: 'Neha receives Manipal University Jaipur gold medal',
          description: "Congratulations to Neha! She received the gold medal for achieving the highest GPA in her Computer Science class at Manipal University Jaipur!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2021-11-01_neha-receives-manipal-university-jaipur-gold-medal.html";
            },},{id: "news-collaborator-dr-nikita-nogovitsyn-publishes-schizophrenia-research-paper",
          title: 'Collaborator Dr. Nikita Nogovitsyn publishes Schizophrenia Research paper',
          description: "Congratulations to our collaborator Dr. Nikita Nogovitsyn on his Schizophrenia Research paper!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-01-01_collaborator-dr-nikita-nogovitsyn-publishes-schizophrenia-research-paper.html";
            },},{id: "news-two-exchange-students-approved-for-mitacs-globalink-research-internship",
          title: 'Two exchange students approved for Mitacs Globalink Research Internship',
          description: "Our lab had two exchange students approved for the Mitacs Globalink Research Internship. The fully-funded students joined our lab in May 2022.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-01-01_two-exchange-students-approved-for-mitacs-globalink-research-internship.html";
            },},{id: "news-youssef-master-s-work-accepted-at-isbi-2022",
          title: 'Youssef master’s work accepted at ISBI 2022',
          description: "Congratulations to Youssef! His master&#39;s work was accepted for publication at the 2022 ISBI.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-01-01_youssef-master-s-work-accepted-at-isbi-2022.html";
            },},{id: "news-alexandre-rgb-d-survey-trends-on-deepai",
          title: 'Alexandre RGB-D survey trends on DeepAI',
          description: "Congratulations to Alexandre! His RGB-D datasets survey is trending on the DeepAI platform.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-02-01_alexandre-rgb-d-survey-trends-on-deepai.html";
            },},{id: "news-dr-souza-receives-nvidia-academic-hardware-grant",
          title: 'Dr. Souza receives NVIDIA Academic Hardware Grant',
          description: "Congratulations to Dr. Souza for being awarded the NVIDIA Academic Hardware Grant Program!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-03-01_dr-souza-receives-nvidia-academic-hardware-grant.html";
            },},{id: "news-neha-receives-third-best-poster-at-ucalgary-women-in-data-science",
          title: 'Neha receives third best poster at UCalgary Women in Data Science',
          description: "Congratulations to Neha for receiving the 3rd best poster award at the UCalgary Women in Data Science!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-03-01_neha-receives-third-best-poster-at-ucalgary-women-in-data-science.html";
            },},{id: "news-ai2lab-trainees-attend-ai-week",
          title: 'AI2Lab trainees attend AI Week',
          description: "A large contingent of our trainees attended AI Week. It was a great opportunity to connect with AI researchers.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-05-01_ai2lab-trainees-attend-ai-week.html";
            },},{id: "news-dr-souza-receives-departmental-early-research-excellence-award",
          title: 'Dr. Souza receives Departmental Early Research Excellence Award',
          description: "Congratulations to Dr. Souza on receiving the Departmental Early Research Excellence award from the Electrical and Software Engineering Department of the Schulich School of Engineering.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-05-01_dr-souza-receives-departmental-early-research-excellence-award.html";
            },},{id: "news-alexandre-rgb-d-datasets-survey-accepted-at-cviu",
          title: 'Alexandre RGB-D datasets survey accepted at CVIU',
          description: "Congratulations to Alexandre! His RGB-D datasets survey was accepted at CVIU.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-06-01_alexandre-rgb-d-datasets-survey-accepted-at-cviu.html";
            },},{id: "news-dr-bento-joins-ai2lab",
          title: 'Dr. Bento joins AI2Lab',
          description: "Welcome to Dr. Bento, the newest faculty member to join our lab. She runs an NSERC-funded program on data harmonization, bias and fairness in AI.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-06-01_dr-bento-joins-ai2lab.html";
            },},{id: "news-hanna-and-natalia-receive-brain-create-scholarships",
          title: 'Hanna and Natalia receive BRAIN CREATE scholarships',
          description: "Congratulations to Hanna and Natalia for being awarded BRAIN CREATE scholarships!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-06-01_hanna-and-natalia-receive-brain-create-scholarships.html";
            },},{id: "news-mri-reconstruction-challenge-paper-accepted-at-frontiers-in-neuroscience",
          title: 'MRI reconstruction challenge paper accepted at Frontiers in Neuroscience',
          description: "Congratulations to Youssef and our collaborators. Our MRI reconstruction challenge paper was accepted at Frontiers in Neuroscience!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-06-01_mri-reconstruction-challenge-paper-accepted-at-frontiers-in-neuroscience.html";
            },},{id: "news-neha-receives-grace-hopper-celebration-scholarship",
          title: 'Neha receives Grace Hopper celebration scholarship',
          description: "Congratulations to Neha for receiving the Grace Hopper celebration scholarship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-06-01_neha-receives-grace-hopper-celebration-scholarship.html";
            },},{id: "news-youssef-and-neha-represent-ai2lab-at-deep-learning-for-medical-imaging-school",
          title: 'Youssef and Neha represent AI2Lab at Deep Learning for Medical Imaging School',
          description: "Youssef and Neha are representing our lab at the Deep Learning for Medical Imaging School!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-06-01_youssef-and-neha-represent-ai2lab-at-deep-learning-for-medical-imaging-school.html";
            },},{id: "news-domain-adaptation-benchmark-accepted-at-frontiers-in-neuroscience",
          title: 'Domain adaptation benchmark accepted at Frontiers in Neuroscience',
          description: "Congratulations to Parisa and our collaborators. Our domain adaptation benchmark paper was accepted at Frontiers in Neuroscience!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-08-01_domain-adaptation-benchmark-accepted-at-frontiers-in-neuroscience.html";
            },},{id: "news-abbas-mahsa-and-rodrigo-win-ages-scholarships",
          title: 'Abbas, Mahsa and Rodrigo win AGES scholarships',
          description: "Congratulations to Abbas, Mahsa, and Rodrigo for winning Alberta Graduate Excellence Scholarships!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-10-01_abbas-mahsa-and-rodrigo-win-ages-scholarships.html";
            },},{id: "news-alexandre-completes-cs-phd-candidacy-exam",
          title: 'Alexandre completes CS PhD candidacy exam',
          description: "Congratulations to Alexandre on his successful CS PhD candidacy exam!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-11-01_alexandre-completes-cs-phd-candidacy-exam.html";
            },},{id: "news-amin-paper-accepted-at-empirical-software-engineering",
          title: 'Amin paper accepted at Empirical Software Engineering',
          description: "Congratulations to Amin! His paper evaluating the robustness of federated learning has been accepted at Empirical Software Engineering!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-11-01_amin-paper-accepted-at-empirical-software-engineering.html";
            },},{id: "news-javier-guerra-receives-4th-best-paper-at-sipaim",
          title: 'Javier Guerra receives 4th best paper at SIPAIM',
          description: "Congratulations to Javier Guerra, supervised by Dr. Frayne and co-supervised by Dr. Bento, on receiving the 4th best paper at the SIPAIM conference!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-11-01_javier-guerra-receives-4th-best-paper-at-sipaim.html";
            },},{id: "news-rodrigo-receives-mitacs-business-strategy-internship",
          title: 'Rodrigo receives MITACS Business Strategy Internship',
          description: "Congratulations to Rodrigo on receiving a MITACS Business Strategy Internship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-11-01_rodrigo-receives-mitacs-business-strategy-internship.html";
            },},{id: "news-youssef-successfully-completes-bme-master-s-defence",
          title: 'Youssef successfully completes BME master’s defence',
          description: "Congratulations to Youssef on his successful BME master&#39;s defense!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-11-01_youssef-successfully-completes-bme-master-s-defence.html";
            },},{id: "news-abbas-selected-for-altaml-winter-internship-cohort",
          title: 'Abbas selected for AltaML winter internship cohort',
          description: "Congratulations to Abbas on being selected for the AltaML winter internship cohort!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-12-01_abbas-selected-for-altaml-winter-internship-cohort.html";
            },},{id: "news-hanna-and-rodrigo-challenge-proposal-accepted-at-isbi-2023",
          title: 'Hanna and Rodrigo challenge proposal accepted at ISBI 2023',
          description: "Congratulations to Hanna and Rodrigo on having a challenge proposal accepted at the 2023 ISBI!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-12-01_hanna-and-rodrigo-challenge-proposal-accepted-at-isbi-2023.html";
            },},{id: "news-parisa-successfully-completes-ese-master-s-defence",
          title: 'Parisa successfully completes ESE master’s defence',
          description: "Congratulations to Parisa on her successful ESE master&#39;s defense!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2022-12-01_parisa-successfully-completes-ese-master-s-defence.html";
            },},{id: "news-dr-bento-awarded-nserc-alliance-grant",
          title: 'Dr. Bento awarded NSERC Alliance grant',
          description: "Congratulations to Dr. Bento on being awarded an NSERC Alliance – Alberta Innovates Advance stream I grant!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-01-01_dr-bento-awarded-nserc-alliance-grant-2.html";
            },},{id: "news-pedro-receives-university-of-calgary-eyes-high-postdoctoral-fellowship",
          title: 'Pedro receives University of Calgary Eyes High Postdoctoral Fellowship',
          description: "Congratulations to Pedro on receiving the University of Calgary Eyes High Postdoctoral Fellowship.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-01-01_pedro-receives-university-of-calgary-eyes-high-postdoctoral-fellowship.html";
            },},{id: "news-souza-deshpande-and-bento-awarded-nserc-alliance-grant",
          title: 'Souza, Deshpande and Bento awarded NSERC Alliance grant',
          description: "Congratulations to Drs. Souza, Deshpande, and Bento on being awarded an NSERC Alliance – Alberta Innovates Advance stream II grant!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-01-01_souza-deshpande-and-bento-awarded-nserc-alliance-grant.html";
            },},{id: "news-ai2lab-members-receive-upper-bound-travel-bursaries",
          title: 'AI2Lab members receive Upper Bound travel bursaries',
          description: "Congratulations to all the AI2Lab members that received the Upper Bound travel bursary!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-02-01_ai2lab-members-receive-upper-bound-travel-bursaries.html";
            },},{id: "news-amin-paper-extended-to-2023-icse",
          title: 'Amin paper extended to 2023 ICSE',
          description: "Congratulations to Amin on getting an extension of his paper investigating the robustness of federated learning to the 2023 ICSE!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-02-01_amin-paper-extended-to-2023-icse.html";
            },},{id: "news-hanna-and-rodrigo-ismrm-abstract-selected-for-oral-presentation",
          title: 'Hanna and Rodrigo ISMRM abstract selected for oral presentation',
          description: "Congratulations to Hanna and Rodrigo on their ISMRM abstract being accepted for an oral presentation! Less than 18% of abstracts are selected for oral presentations.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-02-01_hanna-and-rodrigo-ismrm-abstract-selected-for-oral-presentation.html";
            },},{id: "news-mahsa-receives-multiple-ta-awards",
          title: 'Mahsa receives multiple TA awards',
          description: "Congratulations to Mahsa on receiving awards for Fall 2022 TA of the Week, TA of the Semester, and SSE first-year Best TA!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-02-01_mahsa-receives-multiple-ta-awards.html";
            },},{id: "news-dr-souza-receives-schulich-teaching-excellence-award",
          title: 'Dr. Souza receives Schulich teaching excellence award',
          description: "Congratulations to Dr. Souza on receiving the teaching excellence award from the Schulich School of Engineering!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-03-01_dr-souza-receives-schulich-teaching-excellence-award.html";
            },},{id: "news-edited-mrs-reconstruction-challenge-held-at-isbi-2023",
          title: 'Edited-MRS reconstruction challenge held at ISBI 2023',
          description: "Congratulations to Hanna and Rodrigo on organizing a successful Edited-MRS reconstruction challenge during the 2023 ISBI. The team Deep Spectral Divers from MICLab won the challenge!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-04-01_edited-mrs-reconstruction-challenge-held-at-isbi-2023.html";
            },},{id: "news-hanna-and-rodrigo-work-featured-in-computer-vision-news",
          title: 'Hanna and Rodrigo work featured in Computer Vision News',
          description: "Hanna and Rodrigo&#39;s work was featured in Computer Vision News!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-04-01_hanna-and-rodrigo-work-featured-in-computer-vision-news.html";
            },},{id: "news-neha-gets-internship-at-altaml",
          title: 'Neha gets internship at AltaML',
          description: "Congratulations to Neha on getting an internship at AltaML!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-04-01_neha-gets-internship-at-altaml.html";
            },},{id: "news-armin-receives-alberta-innovates-summer-research-studentship",
          title: 'Armin receives Alberta Innovates Summer Research Studentship',
          description: "Congratulations to Armin who received the Alberta Innovates Summer Research Studentship and joined our lab for summer research on AI and imaging!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-05-01_armin-receives-alberta-innovates-summer-research-studentship.html";
            },},{id: "news-farzaneh-receives-hbi-international-graduate-recruitment-scholarship",
          title: 'Farzaneh receives HBI International Graduate Recruitment Scholarship',
          description: "Congratulations to Farzaneh who received the HBI International Graduate Recruitment Scholarship and is joining our lab Fall 2023 for her PhD!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-05-01_farzaneh-receives-hbi-international-graduate-recruitment-scholarship.html";
            },},{id: "news-yogesh-timothy-swastik-mansi-and-akil-receive-mitacs-scholarships",
          title: 'Yogesh, Timothy, Swastik, Mansi and Akil receive MITACS scholarships',
          description: "Congratulations and welcome to Yogesh, Timothy, Swastik, Mansi and Akil! They received a MITACS Globalink scholarship to spend the summer doing research in our lab!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-05-01_yogesh-timothy-swastik-mansi-and-akil-receive-mitacs-scholarships.html";
            },},{id: "news-abbas-wins-alberta-graduate-excellence-scholarship-for-second-time",
          title: 'Abbas wins Alberta Graduate Excellence Scholarship for second time',
          description: "Congratulations to Abbas for winning the Alberta Graduate Excellence Scholarship for the second time!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-06-01_abbas-wins-alberta-graduate-excellence-scholarship-for-second-time.html";
            },},{id: "news-natalia-wins-alberta-graduate-excellence-research-scholarship",
          title: 'Natalia wins Alberta Graduate Excellence Research Scholarship',
          description: "Congratulations to Natalia for winning the Alberta Graduate Excellence Research Scholarship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-06-01_natalia-wins-alberta-graduate-excellence-research-scholarship.html";
            },},{id: "news-natalia-wins-nserc-master-s-scholarship",
          title: 'Natalia wins NSERC master’s scholarship',
          description: "Congratulations to Natalia for winning the competitive NSERC master&#39;s scholarship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-06-01_natalia-wins-nserc-master-s-scholarship.html";
            },},{id: "news-neha-and-mahsa-paper-accepted-at-icml-workshop",
          title: 'Neha and Mahsa paper accepted at ICML workshop',
          description: "Congratulations to Neha and Mahsa on having a paper accepted at the 2023 ICML workshop on Interpretable Machine Learning in Healthcare!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-06-01_neha-and-mahsa-paper-accepted-at-icml-workshop.html";
            },},{id: "news-neha-presents-at-icml-healthcare-workshop",
          title: 'Neha presents at ICML healthcare workshop',
          description: "Neha presented her work in collaboration with Mahsa at the ICML workshop on Interpretable Machine Learning in Healthcare!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-07-01_neha-presents-at-icml-healthcare-workshop.html";
            },},{id: "news-ai2lab-bids-farewell-to-mitacs-summer-students",
          title: 'AI2Lab bids farewell to MITACS summer students',
          description: "We bid our MITACS summer students farewell! It was a pleasure working with Timothy, Yogesh, Swastik, Mansi, and Akhil!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-08-01_ai2lab-bids-farewell-to-mitacs-summer-students.html";
            },},{id: "news-hanna-receives-alberta-graduate-excellence-scholarship",
          title: 'Hanna receives Alberta Graduate Excellence Scholarship',
          description: "Congratulations to Hanna on receiving the Alberta Graduate Excellence Scholarship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-08-01_hanna-receives-alberta-graduate-excellence-scholarship-2.html";
            },},{id: "news-mahsa-work-accepted-at-miccai-fairness-workshop",
          title: 'Mahsa work accepted at MICCAI Fairness workshop',
          description: "Congratulations to Mahsa on her work accepted at the 2023 MICCAI Workshop on Fairness of AI in Medical Imaging. The work was done in collaboration with Mansi, Akhil and Neha!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-08-01_mahsa-work-accepted-at-miccai-fairness-workshop.html";
            },},{id: "news-neha-rodrigo-and-hanna-papers-accepted-at-miccai-workshop",
          title: 'Neha, Rodrigo and Hanna papers accepted at MICCAI workshop',
          description: "Congratulations to Neha, Rodrigo and Hanna on having their papers accepted at the 2023 MICCAI workshop on Machine Learning in Medical Imaging!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-08-01_neha-rodrigo-and-hanna-papers-accepted-at-miccai-workshop.html";
            },},{id: "news-rodrigo-successfully-completes-msc-defence",
          title: 'Rodrigo successfully completes MSc defence',
          description: "Congratulations to Rodrigo on a successful MSc defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-08-01_rodrigo-successfully-completes-msc-defence.html";
            },},{id: "news-abbas-paper-accepted-at-ieee-wacv",
          title: 'Abbas paper accepted at IEEE WACV',
          description: "Congratulations to Abbas and co-authors on having his paper titled &quot;Unsupervised Domain Adaptation of MRI Skull-stripping Trained on Adult Data to Newborns&quot; accepted at IEEE WACV!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-10-01_abbas-paper-accepted-at-ieee-wacv.html";
            },},{id: "news-mahsa-wins-best-poster-award-at-miccai-faimi",
          title: 'Mahsa wins best poster award at MICCAI FAIMI',
          description: "Congratulations to Mahsa on receiving the best poster award at the MICCAI FAIMI workshop!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-10-01_mahsa-wins-best-poster-award-at-miccai-faimi.html";
            },},{id: "news-neha-successfully-completes-msc-defence",
          title: 'Neha successfully completes MSc defence',
          description: "Congratulations to Neha on her successful MSc defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-11-01_neha-successfully-completes-msc-defence.html";
            },},{id: "news-hanna-receives-2023-bme-research-excellence-award",
          title: 'Hanna receives 2023 BME Research Excellence Award',
          description: "Congratulations to Hanna on receiving the 2023 BME Research Excellence Award!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-12-01_hanna-receives-2023-bme-research-excellence-award.html";
            },},{id: "news-hanna-receives-university-of-calgary-graduate-studies-scholarship",
          title: 'Hanna receives University of Calgary Graduate Studies Scholarship',
          description: "Congratulations to Hanna on receiving the University of Calgary Graduate Studies Scholarship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-12-01_hanna-receives-university-of-calgary-graduate-studies-scholarship.html";
            },},{id: "news-mohammad-completes-phd-candidacy-exam",
          title: 'Mohammad completes PhD candidacy exam',
          description: "Congratulations to Mohammad on his successful PhD candidacy exam!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-12-01_mohammad-completes-phd-candidacy-exam.html";
            },},{id: "news-natalia-receives-alberta-innovates-graduate-student-scholarship",
          title: 'Natalia receives Alberta Innovates Graduate Student Scholarship',
          description: "Congratulations to Natalia on receiving the Alberta Innovates Graduate Student scholarship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-12-01_natalia-receives-alberta-innovates-graduate-student-scholarship.html";
            },},{id: "news-pedro-receives-harley-hotchkiss-samuel-weiss-postdoctoral-fellowship",
          title: 'Pedro receives Harley Hotchkiss–Samuel Weiss Postdoctoral Fellowship',
          description: "Congratulations to Pedro on receiving the Harley Hotchkiss – Samuel Weiss Postdoctoral Fellowship from the Hotchkiss Brain Institute.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-12-01_pedro-receives-harley-hotchkiss-samuel-weiss-postdoctoral-fellowship.html";
            },},{id: "news-souza-and-bento-have-alberta-innovates-levmax-grant-approved",
          title: 'Souza and Bento have Alberta Innovates LEVMAX grant approved',
          description: "Congratulations to Drs. Souza and Bento on having an Alberta Innovates LEVMAX grant approved!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2023-12-01_souza-and-bento-have-alberta-innovates-levmax-grant-approved.html";
            },},{id: "news-dr-bento-awarded-nserc-alliance-grant",
          title: 'Dr. Bento awarded NSERC Alliance grant',
          description: "Congratulations to Dr. Bento on being awarded an NSERC Alliance – Alberta Innovates Advance stream II grant!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-01-01_dr-bento-awarded-nserc-alliance-grant.html";
            },},{id: "news-hanna-completes-stage-1-phd-candidacy-exam",
          title: 'Hanna completes Stage 1 PhD candidacy exam',
          description: "Congratulations to Hanna on a successful stage 1 PhD candidacy exam!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-01-01_hanna-completes-stage-1-phd-candidacy-exam.html";
            },},{id: "news-hanna-natalia-and-amir-abstracts-accepted-at-ismrm-2024",
          title: 'Hanna, Natalia and Amir abstracts accepted at ISMRM 2024',
          description: "Congratulations to Hanna, Natalia, and Amir for having abstracts accepted at the 2024 ISMRM!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-01-01_hanna-natalia-and-amir-abstracts-accepted-at-ismrm-2024.html";
            },},{id: "news-mahsa-receives-alberta-graduate-excellence-scholarship",
          title: 'Mahsa receives Alberta Graduate Excellence Scholarship',
          description: "Congratulations to Mahsa on receiving the Alberta Graduate Excellence Scholarship (AGES) award for Winter 2024!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-01-01_mahsa-receives-alberta-graduate-excellence-scholarship.html";
            },},{id: "news-hanna-receives-alberta-innovates-graduate-student-scholarship",
          title: 'Hanna receives Alberta Innovates Graduate Student Scholarship',
          description: "Congratulations to Hanna on receiving the Alberta Innovates Graduate Student Scholarship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-02-01_hanna-receives-alberta-innovates-graduate-student-scholarship.html";
            },},{id: "news-peyman-receives-mitacs-accelerate-graduate-research-internship",
          title: 'Peyman receives Mitacs-Accelerate Graduate Research Internship',
          description: "Congratulations to Peyman on receiving the Mitacs-Accelerate Graduate Research Internship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-02-01_peyman-receives-mitacs-accelerate-graduate-research-internship.html";
            },},{id: "news-abbas-mahsa-and-mohammad-receive-ese-graduate-research-awards",
          title: 'Abbas, Mahsa and Mohammad receive ESE Graduate Research Awards',
          description: "Congratulations to Abbas, Mahsa and Mohammad on receiving the ESE Graduate Research Awards!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-03-01_abbas-mahsa-and-mohammad-receive-ese-graduate-research-awards.html";
            },},{id: "news-abbas-receives-graduate-student-research-impact-excellence-award",
          title: 'Abbas receives Graduate Student Research Impact Excellence Award',
          description: "Congratulations to Abbas on receiving the Graduate Student Research Impact Excellence Award!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-03-01_abbas-receives-graduate-student-research-impact-excellence-award.html";
            },},{id: "news-aminreza-abbasi-receives-alberta-innovates-summer-research-studentship",
          title: 'Aminreza Abbasi receives Alberta Innovates Summer Research Studentship',
          description: "Congratulations to Aminreza Abbasi on receiving an Alberta Innovates Summer Research Studentship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-03-01_aminreza-abbasi-receives-alberta-innovates-summer-research-studentship.html";
            },},{id: "news-daniel-lee-and-grazia-mena-awarded-nserc-usras",
          title: 'Daniel Lee and Grazia Mena awarded NSERC USRAs',
          description: "Congratulations to Daniel Lee and Grazia Mena on being awarded NSERC USRAs!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-03-01_daniel-lee-and-grazia-mena-awarded-nserc-usras.html";
            },},{id: "news-dr-bento-organizes-successful-wids-event",
          title: 'Dr. Bento organizes successful WiDS event',
          description: "Congratulations to Dr. Bento for organizing a very successful WiDS event!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-03-01_dr-bento-organizes-successful-wids-event.html";
            },},{id: "news-dr-leticia-rittner-awarded-killam-visiting-scholar",
          title: 'Dr. Leticia Rittner awarded Killam Visiting Scholar',
          description: "Congratulations to Dr. Leticia Rittner on being awarded the Killam Visiting Scholar! Drs. Rittner and Bento spearheaded the application.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-03-01_dr-leticia-rittner-awarded-killam-visiting-scholar.html";
            },},{id: "news-hanna-bugler-wins-wids-best-poster-award",
          title: 'Hanna Bugler wins WiDS best poster award',
          description: "Congratulations to Hanna Bugler on winning the WiDS best poster award!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-03-01_hanna-bugler-wins-wids-best-poster-award.html";
            },},{id: "news-hanna-receives-graduate-teaching-assistant-award",
          title: 'Hanna receives Graduate Teaching Assistant Award',
          description: "Congratulations to Hanna on receiving a Graduate Teaching Assistant Award!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-03-01_hanna-receives-graduate-teaching-assistant-award.html";
            },},{id: "news-natalia-paper-accepted-in-mrm",
          title: 'Natalia paper accepted in MRM',
          description: "Congratulations to Natalia on having her MRM paper accepted for publication!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-03-01_natalia-paper-accepted-in-mrm.html";
            },},{id: "news-rodrigo-hanna-and-gabriel-paper-accepted-at-magma",
          title: 'Rodrigo, Hanna and Gabriel paper accepted at MAGMA',
          description: "Congratulations to Rodrigo, Hanna, and Gabriel on having the Edited-MRS reconstruction challenge paper accepted at MAGMA!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-03-01_rodrigo-hanna-and-gabriel-paper-accepted-at-magma.html";
            },},{id: "news-souza-and-bento-awarded-alberta-innovates-levmax-health-grant",
          title: 'Souza and Bento awarded Alberta Innovates LevMax-Health grant',
          description: "Congratulations to Drs. Souza and Bento on being awarded an Alberta Innovates LevMax-Health grant!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-03-01_souza-and-bento-awarded-alberta-innovates-levmax-health-grant.html";
            },},{id: "news-abbas-paper-accepted-at-midl-2024",
          title: 'Abbas paper accepted at MIDL 2024',
          description: "Congratulations to Abbas and co-authors on having a full paper accepted at the 2024 MIDL!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-04-01_abbas-paper-accepted-at-midl-2024.html";
            },},{id: "news-dr-bento-gives-invited-talk-at-brainn-congress",
          title: 'Dr. Bento gives invited talk at BRAINN Congress',
          description: "Congratulations to Dr. Bento on her excellent invited talk at the 10th BRAINN Congress!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-04-01_dr-bento-gives-invited-talk-at-brainn-congress.html";
            },},{id: "news-dr-souza-and-team-selected-for-spark-alberta",
          title: 'Dr. Souza and team selected for SPARK Alberta',
          description: "Congratulations to Dr. Souza and the team on being selected for the SPARK Alberta program!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-04-01_dr-souza-and-team-selected-for-spark-alberta.html";
            },},{id: "news-hanna-and-rodrigo-work-accepted-at-elsevier-mri",
          title: 'Hanna and Rodrigo work accepted at Elsevier MRI',
          description: "Congratulations to Hanna and Rodrigo on having their work accepted for publication at Elsevier MRI!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-05-01_hanna-and-rodrigo-work-accepted-at-elsevier-mri.html";
            },},{id: "news-anik-successfully-completes-msc-defence",
          title: 'Anik successfully completes MSc defence',
          description: "Congratulations to Anik on a successful MSc defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-06-01_anik-successfully-completes-msc-defence.html";
            },},{id: "news-hanna-wins-dragon-s-den-people-s-choice",
          title: 'Hanna wins Dragon’s Den People’s Choice',
          description: "Congratulations to Hanna on winning the Dragon&#39;s Den People&#39;s Choice at the HBI research day!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-06-01_hanna-wins-dragon-s-den-people-s-choice.html";
            },},{id: "news-peyman-receives-alberta-graduate-excellence-scholarship",
          title: 'Peyman receives Alberta Graduate Excellence Scholarship',
          description: "Congratulations to Peyman on receiving an Alberta Graduate Excellence scholarship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-06-01_peyman-receives-alberta-graduate-excellence-scholarship.html";
            },},{id: "news-peyman-work-accepted-for-publication-at-miccai",
          title: 'Peyman work accepted for publication at MICCAI',
          description: "Congratulations to Peyman on having his work accepted for publication at MICCAI!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-06-01_peyman-work-accepted-for-publication-at-miccai.html";
            },},{id: "news-abbas-presents-at-midl-2024-in-paris",
          title: 'Abbas presents at MIDL 2024 in Paris',
          description: "Abbas presents his work in Paris at the 2024 MIDL!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-07-01_abbas-presents-at-midl-2024-in-paris.html";
            },},{id: "news-ai2lab-group-hike-in-kananaskis",
          title: 'AI2Lab group hike in Kananaskis',
          description: "Another successful group hike in Kananaskis!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-07-01_ai2lab-group-hike-in-kananaskis.html";
            },},{id: "news-hanna-completes-field-of-study-exam",
          title: 'Hanna completes field of study exam',
          description: "Congratulations to Hanna on a successful field of study exam!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-07-01_hanna-completes-field-of-study-exam.html";
            },},{id: "news-mahsa-receives-international-master-s-scholarship",
          title: 'Mahsa receives International Master’s Scholarship',
          description: "Congratulations to Mahsa on receiving the Faculty of Graduate Studies International Master&#39;s Scholarship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-07-01_mahsa-receives-international-master-s-scholarship.html";
            },},{id: "news-mohammad-paper-accepted-at-ieee-itsc-2024",
          title: 'Mohammad paper accepted at IEEE ITSC 2024',
          description: "Congratulations to Mohammad on having a paper accepted at the 2024 IEEE ITSC!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-07-01_mohammad-paper-accepted-at-ieee-itsc-2024.html";
            },},{id: "news-ai2lab-welcomes-new-fall-2024-trainees",
          title: 'AI2Lab welcomes new Fall 2024 trainees',
          description: "Welcome to all the new trainees joining AI2Lab in Fall 2024!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-09-01_ai2lab-welcomes-new-fall-2024-trainees.html";
            },},{id: "news-farzaneh-and-kaue-papers-accepted-at-sipaim-2024",
          title: 'Farzaneh and Kaue papers accepted at SIPAIM 2024',
          description: "Congratulations to Farzaneh and Kaue on having their papers accepted at SIPAIM 2024!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-09-01_farzaneh-and-kaue-papers-accepted-at-sipaim-2024.html";
            },},{id: "news-mahsa-and-anik-papers-accepted-at-frontiers",
          title: 'Mahsa and Anik papers accepted at Frontiers',
          description: "Congratulations to Mahsa and Anik on having their papers accepted at Frontiers in Computational Neuroscience!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-09-01_mahsa-and-anik-papers-accepted-at-frontiers.html";
            },},{id: "news-hanna-receives-alberta-graduate-excellence-scholarship",
          title: 'Hanna receives Alberta Graduate Excellence Scholarship',
          description: "Congratulations to Hanna on receiving the Alberta Graduate Excellence Scholarships (AGES) - Doctoral Research!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-10-01_hanna-receives-alberta-graduate-excellence-scholarship.html";
            },},{id: "news-jacob-and-team-place-third-in-2024-isles-challenge",
          title: 'Jacob and team place third in 2024 ISLES challenge',
          description: "Congratulations to Jacob and the team on placing 3rd in the 2024 ISLES challenge at MICCAI!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-10-01_jacob-and-team-place-third-in-2024-isles-challenge.html";
            },},{id: "news-ai2lab-says-farewell-to-amir",
          title: 'AI2Lab says farewell to Amir',
          description: "The lab says farewell to Amir, who recently moved on to a job at Synex.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-11-01_ai2lab-says-farewell-to-amir.html";
            },},{id: "news-dr-souza-awarded-ucalgary-connector-grant",
          title: 'Dr. Souza awarded UCalgary Connector grant',
          description: "Congratulations to Dr. Souza on being awarded a UCalgary Connector grant!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-11-01_dr-souza-awarded-ucalgary-connector-grant.html";
            },},{id: "news-dr-souza-co-applicant-on-successful-levmax-health-grant",
          title: 'Dr. Souza co-applicant on successful LevMax-Health grant',
          description: "Congratulations to Dr. Souza, a co-applicant in a successful LevMax-Health grant. This grant will further broaden the lab work beyond brain imaging!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-11-01_dr-souza-co-applicant-on-successful-levmax-health-grant.html";
            },},{id: "news-rittner-bento-and-souza-receive-cnpq-grant",
          title: 'Rittner, Bento and Souza receive CNPq grant',
          description: "Congratulations to Drs. Rittner, Bento, and Souza on receiving a CNPq grant to increase research exchanges between UCalgary and UNICAMP!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-11-01_rittner-bento-and-souza-receive-cnpq-grant.html";
            },},{id: "news-abbas-omidi-successfully-completes-msc-defence",
          title: 'Abbas Omidi successfully completes MSc defence',
          description: "Congratulations to Abbas Omidi on a successful MSc defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-12-01_abbas-omidi-successfully-completes-msc-defence.html";
            },},{id: "news-natalia-successfully-completes-msc-defence",
          title: 'Natalia successfully completes MSc defence',
          description: "Congratulations to Natalia on a successful MSc defence. Natalia will be joining Circle Cardiovascular in January.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2024-12-01_natalia-successfully-completes-msc-defence.html";
            },},{id: "news-dr-bento-receives-schulich-teaching-and-momentum-awards",
          title: 'Dr. Bento receives Schulich teaching and momentum awards',
          description: "Congratulations to Dr. Bento on receiving the Schulich Undergraduate Teaching and Momentum Excellence awards!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-02-01_dr-bento-receives-schulich-teaching-and-momentum-awards.html";
            },},{id: "news-ai2lab-welcomes-ana-clara-silveira-and-wesna-araujo",
          title: 'AI2Lab welcomes Ana Clara Silveira and Wesna Araujo',
          description: "The AI2Lab welcomes Ana Clara Silveira and Wesna Araujo, visiting students from UNICAMP who stayed with the lab through the end of May.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-03-01_ai2lab-welcomes-ana-clara-silveira-and-wesna-araujo.html";
            },},{id: "news-alexandre-lopes-and-peyman-tahghighi-complete-phd-defences",
          title: 'Alexandre Lopes and Peyman Tahghighi complete PhD defences',
          description: "Congratulations to Drs. Alexandre Lopes and Peyman Tahghighi on their successful PhD defences!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-03-01_alexandre-lopes-and-peyman-tahghighi-complete-phd-defences.html";
            },},{id: "news-ana-clara-receives-women-in-data-science-best-poster-award",
          title: 'Ana Clara receives Women in Data Science best poster award',
          description: "Congratulations to Ana Clara on receiving the best poster award in the Women in Data Science!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-03-01_ana-clara-receives-women-in-data-science-best-poster-award.html";
            },},{id: "news-anik-das-presents-at-spie-2025",
          title: 'Anik Das presents at SPIE 2025',
          description: "Congratulations to Anik Das, MSc, for presenting their work at the 2025 SPIE!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-03-01_anik-das-presents-at-spie-2025.html";
            },},{id: "news-dr-bento-delivers-keynote-at-fairness-2025",
          title: 'Dr. Bento delivers keynote at Fairness 2025',
          description: "Congratulations to Dr. Bento on delivering a keynote during the 1st International Workshop on Fairness in Software Systems (Fairness 2025)!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-03-01_dr-bento-delivers-keynote-at-fairness-2025.html";
            },},{id: "news-mahsa-dibaji-successfully-completes-msc-defence",
          title: 'Mahsa Dibaji successfully completes MSc defence',
          description: "Congratulations to Mahsa Dibaji on her successful MSc Defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-03-01_mahsa-dibaji-successfully-completes-msc-defence.html";
            },},{id: "news-stephen-moore-and-nour-khalefa-receive-awards",
          title: 'Stephen Moore and Nour Khalefa receive awards',
          description: "Congratulations to Stephen Moore for receiving the 2024 BME Research Excellence Award and Nour Khalefa for receiving the Alberta Graduate Excellence Scholarship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-03-01_stephen-moore-and-nour-khalefa-receive-awards.html";
            },},{id: "news-stephen-moore-awarded-nserc-cgs-m-scholarship",
          title: 'Stephen Moore awarded NSERC CGS-M scholarship',
          description: "Congratulations to Stephen Moore on being awarded an NSERC CGS-M scholarship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-04-01_stephen-moore-awarded-nserc-cgs-m-scholarship.html";
            },},{id: "news-dr-ospel-bento-goyal-and-souza-awarded-rsna-grant",
          title: 'Dr. Ospel, Bento, Goyal and Souza awarded RSNA grant',
          description: "Congratulations to Dr. Ospel (PI) and Drs. Bento, Goyal, and Souza (co-PIs) on being awarded an RSNA Research Fellow Grant!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-05-01_dr-ospel-bento-goyal-and-souza-awarded-rsna-grant.html";
            },},{id: "news-farzaneh-dehghani-completes-bme-stage-1-candidacy-defence",
          title: 'Farzaneh Dehghani completes BME Stage 1 candidacy defence',
          description: "Congratulations to Farzaneh Dehghani on a successful BME Stage 1 candidacy defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-05-01_farzaneh-dehghani-completes-bme-stage-1-candidacy-defence.html";
            },},{id: "news-hanna-bugler-awarded-nserc-doctoral-scholarship",
          title: 'Hanna Bugler awarded NSERC doctoral scholarship',
          description: "Congratulations to Hanna Bugler on being awarded an NSERC doctoral scholarship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-05-01_hanna-bugler-awarded-nserc-doctoral-scholarship.html";
            },},{id: "news-mariana-bento-awarded-schulich-momentum-grant",
          title: 'Mariana Bento awarded Schulich Momentum grant',
          description: "Congratulations to Mariana Bento on being awarded a Schulich Momentum grant to develop research in the use of AI in education!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-05-01_mariana-bento-awarded-schulich-momentum-grant.html";
            },},{id: "news-tasneem-nasser-completes-bme-stage-1-candidacy-defence",
          title: 'Tasneem Nasser completes BME Stage 1 candidacy defence',
          description: "Congratulations to Tasneem Nasser on a successful BME Stage 1 candidacy defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-05-01_tasneem-nasser-completes-bme-stage-1-candidacy-defence.html";
            },},{id: "news-tasneem-work-accepted-early-at-miccai-2025",
          title: 'Tasneem work accepted early at MICCAI 2025',
          description: "Congratulations to Tasneem on having her work accepted early at MICCAI 2025!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-05-01_tasneem-work-accepted-early-at-miccai-2025.html";
            },},{id: "news-brooke-kindleman-receives-alberta-graduate-excellence-scholarship",
          title: 'Brooke Kindleman receives Alberta Graduate Excellence Scholarship',
          description: "Congratulations to Brooke Kindleman on being awarded the Alberta Graduate Excellence Scholarship (AGES)!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-07-01_brooke-kindleman-receives-alberta-graduate-excellence-scholarship.html";
            },},{id: "news-gabriel-successfully-completes-msc-defence",
          title: 'Gabriel successfully completes MSc defence',
          description: "Congratulations to Gabriel on a successful MSc defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-07-01_gabriel-successfully-completes-msc-defence.html";
            },},{id: "news-nour-receives-huangqi-sun-memorial-graduate-scholarship",
          title: 'Nour receives Huangqi Sun Memorial Graduate Scholarship',
          description: "Congratulations to Nour on receiving a Huangqi Sun Memorial Graduate Scholarship!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-07-01_nour-receives-huangqi-sun-memorial-graduate-scholarship.html";
            },},{id: "news-saad-mumu-and-youssef-accepted-at-miccai-2025-workshops",
          title: 'Saad, Mumu and Youssef accepted at MICCAI 2025 workshops',
          description: "Congratulations to Saad, Mumu and Youssef on having their work accepted at workshops at MICCAI 2025!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2025-07-01_saad-mumu-and-youssef-accepted-at-miccai-2025-workshops.html";
            },},{id: "news-farzaneh-dehghani-receives-alberta-graduate-excellence-scholarship",
          title: 'Farzaneh Dehghani receives Alberta Graduate Excellence Scholarship',
          description: "Congratulations to Farzaneh Dehghani on being awarded the Alberta Graduate Excellence Scholarship (AGES)!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-01-12_farzaneh-dehghani-receives-alberta-graduate-excellence-scholarship.html";
            },},{id: "news-farzaneh-dehghani-completes-bme-stage-2-candidacy-defence",
          title: 'Farzaneh Dehghani completes BME Stage 2 candidacy defence',
          description: "Congratulations to Farzaneh Dehghani on a successful BME Stage 2 candidacy (Field of Study) defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-02-14_farzaneh-dehghani-completes-bme-stage-2-candidacy-defence.html";
            },},{id: "news-ai2lab-team-volunteers-at-women-in-engineering-day-2026",
          title: 'AI2Lab team volunteers at Women in Engineering Day 2026',
          description: "A team from AI2Lab successfully participated as volunteers in Women in Engineering Day 2026!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-02-18_ai2lab-team-volunteers-at-women-in-engineering-day-2026.html";
            },},{id: "news-arshin-and-anik-works-accepted-at-ismrm-2026",
          title: 'Arshin and Anik works accepted at ISMRM 2026',
          description: "Congratulations to Arshin and Anik on having their works accepted at ISMRM 2026!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-02-20_arshin-and-anik-works-accepted-at-ismrm-2026.html";
            },},{id: "news-zeyad-paper-accepted-at-midl",
          title: 'Zeyad paper accepted at MIDL',
          description: "Congratulations to Zeyad on having his paper accepted at MIDL!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-02-25_zeyad-paper-accepted-at-midl.html";
            },},{id: "news-dr-bento-highlighted-in-women-led-research-feature",
          title: 'Dr. Bento highlighted in Women-Led Research feature',
          description: "Celebrating Women-Led Research: Dr. Bento was highlighted as one of the women researchers helping shape the future of research in Canada.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-02-27_dr-bento-highlighted-in-women-led-research-feature.html";
            },},{id: "news-saad-ashraf-successfully-completes-msc-defence",
          title: 'Saad Ashraf successfully completes MSc defence',
          description: "Congratulations to Saad Ashraf on his successful MSc Defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-03-29_saad-ashraf-successfully-completes-msc-defence.html";
            },},{id: "news-dr-bento-receives-women-in-engineering-amp-geoscience-champion-award",
          title: 'Dr. Bento receives Women in Engineering &amp;amp; Geoscience Champion Award',
          description: "Congratulations to Dr. Bento on receiving the Women in Engineering &amp; Geoscience Champion Award!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-03-30_dr-bento-receives-women-in-engineering-geoscience-champion-award.html";
            },},{id: "news-mohammad-successfully-completes-phd-defence",
          title: 'Mohammad successfully completes PhD defence',
          description: "Congratulations to Dr. Mohammad Sahnoon on his successful PhD defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-04-01_mohammad-sahnoon-phd-defence.html";
            },},{id: "news-brooke-paper-accepted-at-embc-2026",
          title: 'Brooke paper accepted at EMBC 2026',
          description: "Congratulations to Brooke on having her paper accepted at EMBC 2026!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-04-30_brooke-embc-paper.html";
            },},{id: "news-dr-souza-awarded-cfi-jelf-for-glioblastoma-mri-project",
          title: 'Dr. Souza awarded CFI JELF for glioblastoma MRI project',
          description: "Congratulations to Dr. Souza on being awarded a CFI John R. Evans Leaders Fund (JELF) grant for his project “Faster and Smarter MRI for Glioblastoma Monitoring”!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-06-01_drsouza-cfi-jelf.html";
            },},{id: "news-hanna-successfully-completes-phd-defence",
          title: 'Hanna successfully completes PhD defence',
          description: "Congratulations to Dr. Hanna Bugler on her successful PhD defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-06-01_hanna-bugler-phd-defence.html";
            },},{id: "news-stephen-successfully-completes-msc-defence",
          title: 'Stephen successfully completes MSc defence',
          description: "Congratulations to Stephen Moore on his successful MSc defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-07-01_stephen-moore-msc-defence.html";
            },},{id: "news-zeyad-successfully-completes-msc-defence",
          title: 'Zeyad successfully completes MSc defence',
          description: "Congratulations to Zeyad on his successful MSc Defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-07-28_zeyad-msc-defence.html";
            },},{id: "news-mansi-presents-their-work",
          title: 'Mansi presents their work',
          description: "Congratulations to Mansi for presenting their work!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-07-29_mansi-poster.html";
            },},{id: "news-brooke-presents-at-ieee-embc-2026",
          title: 'Brooke presents at IEEE EMBC 2026',
          description: "Congratulations to Brooke for presenting their work at the IEEE EMBC 2026!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-07-30_brooke-embc-poster.html";
            },},{id: "news-dr-souza-awarded-sdtech-ab-grant-for-prehospital-trauma-project",
          title: 'Dr. Souza awarded SDTech AB grant for prehospital trauma project',
          description: "Congratulations to Dr. Souza on being awarded a Space-Defence Technologies Alberta (SDTech AB) grant for his project “Human-centred AI for Prehospital Trauma Care”!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-08-01_drsouza-sdtech-ab-grant.html";
            },},{id: "news-andrea-presents-at-the-bme-undergraduate-summer-symposium",
          title: 'Andrea presents at the BME Undergraduate Summer Symposium',
          description: "Congratulations to Andrea for presenting their work at the 20th Annual BME Undergraduate Summer Symposium!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-08-17_andrea-poster_presentation.html";
            },},{id: "news-maya-presents-at-the-bme-undergraduate-summer-symposium",
          title: 'Maya presents at the BME Undergraduate Summer Symposium',
          description: "Congratulations to Maya for presenting their work at the 20th Annual BME Undergraduate Summer Symposium!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-08-18_maya-poster-presentation.html";
            },},{id: "news-dr-bento-nominated-for-an-astech-award",
          title: 'Dr. Bento nominated for an ASTech Award',
          description: "Congratulations to Dr. Bento for being nominated for an ASTech Award!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-08-20_drbento-astech-award.html";
            },},{id: "news-brooke-successfully-completes-msc-defence",
          title: 'Brooke successfully completes MSc defence',
          description: "Congratulations to Brooke on her successful MSc Defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-08-25_brooke-msc-defence.html";
            },},{id: "news-mansi-successfully-completes-msc-defence",
          title: 'Mansi successfully completes MSc defence',
          description: "Congratulations to Mansi on her successful MSc Defence!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-08-30_mansi-msc-defence.html";
            },},{id: "news-hanna-receives-hbi-inspires-postdoctoral-fellowship-in-neuroscience",
          title: 'Hanna receives HBI Inspires Postdoctoral Fellowship in Neuroscience',
          description: "Congratulations to Hanna on receiving the HBI Inspires Postdoctoral Fellowship in Neuroscience!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-09-01_hanna-hbi-inspires-postdoctoral-fellowship.html";
            },},{id: "news-farzaneh-received-best-paper-runner-up-award-at-the-joint-faimi-bridge-and-epimi-workshop-at-miccai-2026",
          title: 'Farzaneh received Best Paper Runner-Up Award at the Joint FAIMI, BRIDGE, and EPIMI...',
          description: "Congratulations to Farzaneh on receiving the Best Paper Runner-Up award at the Joint FAIMI, BRIDGE, and EPIMI Workshop at MICCAI 2026!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-09-30_farzaneh-miccai-award.html";
            },},{id: "news-dr-elisa-schneider-joins-ai2lab-as-a-canada-impact-postdoctoral-fellow",
          title: 'Dr. Elisa Schneider joins AI2Lab as a Canada Impact+ Postdoctoral Fellow',
          description: "Welcome to Dr. Elisa Schneider, who joins the lab as a Canada Impact+ Postdoctoral Fellow!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-10-01_elisa-joins-ai2lab.html";
            },},{id: "news-dr-bento-named-to-avenue-calgary-39-s-top-40-under-40",
          title: 'Dr. Bento named to Avenue Calgary&amp;#39;s Top 40 Under 40',
          description: "Congratulations to Dr. Bento on being named one of Avenue Calgary&#39;s 2026 Top 40 Under 40!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-10-27_drbento-top-40-under-40.html";
            },},{id: "news-tasneem-and-arshin-receive-2026-bme-research-excellence-award",
          title: 'Tasneem and Arshin receive 2026 BME Research Excellence Award',
          description: "Congratulations to Tasneem and Arshin on receiving the 2026 BME Research Excellence Award!",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2026-12-26_tasneem-and-arshin-bme-research-excellence-award.html";
            },},{id: "people-anik-das",
          title: 'Anik_das',
          description: "Research Assistant",
          section: "People",handler: () => {
              window.location.href = "/people/Anik_Das.html";
            },},{id: "people-arshin-soltan",
          title: 'Arshin_soltan',
          description: "PhD Student",
          section: "People",handler: () => {
              window.location.href = "/people/Arshin_Soltan.html";
            },},{id: "people-artemy-gavrilov",
          title: 'Artemy_gavrilov',
          description: "MSc Student",
          section: "People",handler: () => {
              window.location.href = "/people/Artemy_Gavrilov.html";
            },},{id: "people-elisa-terumi",
          title: 'Elisa_terumi',
          description: "Postdoctoral Fellow",
          section: "People",handler: () => {
              window.location.href = "/people/Elisa_Terumi.html";
            },},{id: "people-farzaneh-dehghani",
          title: 'Farzaneh_dehghani',
          description: "PhD Student",
          section: "People",handler: () => {
              window.location.href = "/people/Farzaneh_Dehghani.html";
            },},{id: "people-hanna-bugler",
          title: 'Hanna_bugler',
          description: "Postdoctoral Fellow",
          section: "People",handler: () => {
              window.location.href = "/people/Hanna_Bugler.html";
            },},{id: "people-joanna-lin",
          title: 'Joanna_lin',
          description: "MSc Student",
          section: "People",handler: () => {
              window.location.href = "/people/Joanna_Lin.html";
            },},{id: "people-le-song",
          title: 'Le_song',
          description: "PhD Student",
          section: "People",handler: () => {
              window.location.href = "/people/Le_Song.html";
            },},{id: "people-marjaneh-hosseini",
          title: 'Marjaneh_hosseini',
          description: "PhD Student",
          section: "People",handler: () => {
              window.location.href = "/people/Marjaneh_Hosseini.html";
            },},{id: "people-meg-ghias",
          title: 'Meg_ghias',
          description: "ML Engineer",
          section: "People",handler: () => {
              window.location.href = "/people/Meg_Ghias.html";
            },},{id: "people-mehrnaz-senobari",
          title: 'Mehrnaz_senobari',
          description: "ML Engineer",
          section: "People",handler: () => {
              window.location.href = "/people/Mehrnaz_Senobari.html";
            },},{id: "people-mohamed-mahmoud",
          title: 'Mohamed_mahmoud',
          description: "MSc Student",
          section: "People",handler: () => {
              window.location.href = "/people/Mohamed_Mahmoud.html";
            },},{id: "people-nour-khalefa",
          title: 'Nour_khalefa',
          description: "PhD Student",
          section: "People",handler: () => {
              window.location.href = "/people/Nour_Khalefa.html";
            },},{id: "people-sussane-schmid",
          title: 'Sussane_schmid',
          description: "Postdoctoral Fellow",
          section: "People",handler: () => {
              window.location.href = "/people/Sussane_Schmid.html";
            },},{id: "people-tasneem-nasser",
          title: 'Tasneem_nasser',
          description: "PhD Student",
          section: "People",handler: () => {
              window.location.href = "/people/Tasneem_Nasser.html";
            },},{id: "people-yassien-tawfik",
          title: 'Yassien_tawfik',
          description: "MSc Student",
          section: "People",handler: () => {
              window.location.href = "/people/Yassien_Tawfik.html";
            },},{id: "people-zeyad-aboyoussef",
          title: 'Zeyad_aboyoussef',
          description: "ML Engineer",
          section: "People",handler: () => {
              window.location.href = "/people/Zeyad_Aboyoussef.html";
            },},{id: "projects-faster-and-smarter-mri-for-glioblastoma-monitoring",
          title: 'Faster and Smarter MRI for Glioblastoma Monitoring',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project.html";
            },},{id: "projects-voxel-level-brain-age-prediction-from-regional-brain-ageing-to-self-supervised-learning",
          title: 'Voxel-level Brain Age Prediction: From Regional Brain Ageing to Self-supervised Learning',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project.html";
            },},{id: "projects-machine-learning-for-heterogeneous-brain-mri-bridging-the-gap-to-generalizable-models",
          title: 'Machine Learning for Heterogeneous Brain MRI: Bridging the Gap to Generalizable Models',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project.html";
            },},{id: "projects-human-centred-ai-for-prehospital-trauma-care",
          title: 'Human-centred AI for Prehospital Trauma Care',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project.html";
            },},{id: "projects-responsible-ai-for-healthcare-towards-health-equity",
          title: 'Responsible AI for Healthcare: Towards Health Equity',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project.html";
            },},{id: "projects-responsible-ai-for-stroke-lesion-segmentation-and-outcome-prediction",
          title: 'Responsible AI for Stroke Lesion Segmentation and Outcome Prediction',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project.html";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/example_pdf.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
