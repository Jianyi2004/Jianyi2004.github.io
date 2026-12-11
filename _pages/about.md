---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<span class='anchor' id='about-me'></span>

I am Jianyi Zhou (周健毅), a Ph.D. student at Harbin Institute of Technology, Shenzhen, advised by Prof. [Shuo Yang](https://homepage.hit.edu.cn/yangshuohit?lang=zh).

My research focuses on **tactile dexterous manipulation**: building robots that can feel contact and react to it. I started by estimating touch from egocentric human video ([TouchAnything](https://jianyi2004.github.io/TouchAnything-Website/)), then built a predictive and reactive tactile foundation model ([TouchWorld](https://phanes-lab.github.io/TouchWorld-website/)), and most recently unified tactile data across embodiments to scale tactile dexterous world action models ([TouchWAM](https://touchwam.phanes-ai.com/)). I am also interested in embodied AI security and agent systems for software engineering.


# News
- *2026.12*: &nbsp;🚀 Our paper [TouchWAM](https://touchwam.phanes-ai.com/) was released, with code, data and models!
- *2026.07*: &nbsp;📄 Our paper [TouchWorld](https://arxiv.org/abs/2607.07287) was released on arXiv!
- *2026.05*: &nbsp;🖐️ Our project [TouchAnything](https://jianyi2004.github.io/TouchAnything-Website/) was released!
- *2025.12*: &nbsp;🎉🎉 Awarded National Scholarship!
- *2025.08*: &nbsp;🏆 Won First Prize in National College Student Operating System Competition
- *2025.05*: &nbsp;🎉 Nominated for Outstanding Winner (Top 1.4% globally) in MCM/ICM as Team Leader 

# Publications
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">2026.12</div><img src='images/TouchWAM.svg' alt="TouchWAM architecture: a video DiT and an action DiT coupled by joint self-attention, a tactile stream with tactile flow blocks, and a tactile reflex at inference" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

<span class="tag-selected">Selected</span> [TouchWAM: Unification Unlocks Scale for Tactile Dexterous World Action Models](https://github.com/PhanesAI/TouchWAM/blob/main/assets/TouchWAM.pdf)

**Jianyi Zhou**<sup>\*†</sup>, Yunhao Li<sup>\*†</sup>, Jiangbo Pei<sup>\*†‡</sup>, Feiyang Hong<sup>†</sup>, Maosheng Sun<sup>†</sup>, Kai Tang<sup>†</sup>, Junyu Qu<sup>†</sup>, Daoxuan Zhang<sup>†</sup>, Yujie Wei<sup>†</sup>, Yongjue Cen, Xushi Wang, Weisheng Dai, Ziteng Gao, Kaiyu Hu, Weili Guan, Shuo Yang<sup>§</sup>

*Harbin Institute of Technology, Shenzhen; PHANES AI* &nbsp; (<sup>\*</sup> Equal contribution; <sup>†</sup> Core contributors; <sup>‡</sup> Project lead; <sup>§</sup> Corresponding author)

[**Project Page**](https://touchwam.phanes-ai.com/) / [**Paper**](https://github.com/PhanesAI/TouchWAM/blob/main/assets/TouchWAM.pdf) / [**Code**](https://github.com/PhanesAI/TouchWAM) / [**Data**](https://huggingface.co/collections/PHANES-AI/touchwam-datasets) / [**Model**](https://huggingface.co/collections/PHANES-AI/touchwam-models) / <button class="bib-btn" type="button" aria-expanded="false">BibTeX</button>
- A predictive-and-reactive tactile dexterous world action model that unifies tactile signals, hand joints and arm motion across embodiments into shared formats, pre-trained on 8,048 hours of unified human and robot data.

<div class="bibtex" markdown="0" hidden><button class="bib-copy" type="button">Copy</button><pre>@article{zhou2026touchwam,
  title   = {TouchWAM: Unification Unlocks Scale for
             Tactile Dexterous World Action Models},
  author  = {Zhou, Jianyi and Li, Yunhao and Pei, Jiangbo and Hong, Feiyang and
             Sun, Maosheng and Tang, Kai and Qu, Junyu and Zhang, Daoxuan and
             Wei, Yujie and Cen, Yongjue and Wang, Xushi and Dai, Weisheng and
             Gao, Ziteng and Hu, Kaiyu and Guan, Weili and Yang, Shuo},
  year    = {2026}
}</pre></div>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">2026.07</div><img src='images/TouchWorld_arch.png' alt="TouchWorld architecture: a 1 Hz high-level planning layer with a subtask planner and tactile world model, a 10 Hz visuo-tactile goal-conditioned policy layer, and a 30 Hz reactive tactile refinement layer" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

<span class="tag-selected">Selected</span> [TouchWorld: A Predictive and Reactive Tactile Foundation Model for Dexterous Manipulation](https://arxiv.org/pdf/2607.07287)

**Jianyi Zhou**<sup>\*</sup>, Feiyang Hong<sup>\*</sup>, Yunhao Li<sup>\*</sup>, Yicheng Zhao, Yongjue Cen, Zirui Liu, Jiakang Huang, Zirui Chen, Ruiyang Zhang, Weizhuo Zhu, Xuhua Song, Shuo Yang<sup>†</sup>

*Harbin Institute of Technology, Shenzhen; PHANES AI* &nbsp; (<sup>\*</sup> Equal contribution; <sup>†</sup> Corresponding author)

[**Project Page**](https://phanes-lab.github.io/TouchWorld-website/) / [**Paper**](https://arxiv.org/pdf/2607.07287) / <button class="bib-btn" type="button" aria-expanded="false">BibTeX</button> <span class="cite-count" data-paper-id="_1fbIXsAAAAJ:2osOgNQ5qMEC" hidden></span>
- A predictive-and-reactive tactile foundation model that combines contact-aware tactile subgoal prediction with high-frequency residual refinement for robust dexterous manipulation.

<div class="bibtex" markdown="0" hidden><button class="bib-copy" type="button">Copy</button><pre>@misc{zhou2026touchworldpredictivereactivetactile,
  title         = {TouchWorld: A Predictive and Reactive Tactile Foundation Model for Dexterous Manipulation},
  author        = {Jianyi Zhou and Feiyang Hong and Yunhao Li and Yicheng Zhao and Yongjue Cen and Zirui Liu and Jiakang Huang and Zirui Chen and Ruiyang Zhang and Weizhuo Zhu and Xuhua Song and Shuo Yang},
  year          = {2026},
  eprint        = {2607.07287},
  archivePrefix = {arXiv},
  primaryClass  = {cs.RO},
  url           = {https://arxiv.org/abs/2607.07287}
}</pre></div>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">2026.05</div><img src='images/TouchAnything.png' alt="TouchAnything: egocentric and wrist camera setup with bimanual pressure maps and 3D hand poses" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[TouchAnything: A Dataset and Framework for Bimanual Tactile Estimation from Egocentric Video](https://jianyi2004.github.io/TouchAnything-Website/)

**Jianyi Zhou**, Ziteng Gao, Feiyang Hong, Zirui Liu, Guannan Zhang, Weisheng Dai, Ruichen Zhen, Chuqiao Lyu, Haotian Wu, Yinian Mao, Xushi Wang, Yuxiang Jiang, Wenbo Ding, Shuo Yang

*Harbin Institute of Technology, Shenzhen; Meituan Academy of Robotics; Tsinghua Shenzhen International Graduate School, Tsinghua University*

[**Project Page**](https://jianyi2004.github.io/TouchAnything-Website/) / [**Paper**](https://arxiv.org/pdf/2605.13083) / <button class="bib-btn" type="button" aria-expanded="false">BibTeX</button> <span class="cite-count" data-paper-id="_1fbIXsAAAAJ:9yKSN-GCB0IC" hidden></span>
- The first large-scale multi-view tactile dataset for egocentric hand-object interaction with bimanual 3D hand pose annotations and dense continuous pressure maps.

<div class="bibtex" markdown="0" hidden><button class="bib-copy" type="button">Copy</button><pre>@misc{zhou2026touchanythingdatasetframeworkbimanual,
  title         = {TouchAnything: A Dataset and Framework for Bimanual Tactile Estimation from Egocentric Video},
  author        = {Jianyi Zhou and Ziteng Gao and Feiyang Hong and Zirui Liu and Guannan Zhang and Weisheng Dai and Ruichen Zhen and Chuqiao Lyu and Haotian Wu and Yinian Mao and Xushi Wang and Yuxiang Jiang and Wenbo Ding and Shuo Yang},
  year          = {2026},
  eprint        = {2605.13083},
  archivePrefix = {arXiv},
  primaryClass  = {cs.RO},
  url           = {https://arxiv.org/abs/2605.13083}
}</pre></div>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">2026.05</div><img src='images/ESARBench.png' alt="ESARBench: a UAV agent goes from mission start through exploration and clue discovery to locating the victim" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[ESARBench: A Benchmark for Agentic UAV Embodied Search and Rescue](https://arxiv.org/pdf/2605.01371)

Daoxuan Zhang, Ping Chen, **Jianyi Zhou**, Shuo Yang

*Harbin Institute of Technology, Shenzhen*

[**Project Page**](https://4amgodvzx.github.io/ESAR.github.io) / [**Paper**](https://arxiv.org/pdf/2605.01371) / [**Code**](https://github.com/4amGodvzx/ESAR) / [**Data**](https://huggingface.co/datasets/4amGodvzx/ESAR) / <button class="bib-btn" type="button" aria-expanded="false">BibTeX</button> <span class="cite-count" data-paper-id="_1fbIXsAAAAJ:d1gkVwhDpl0C" hidden></span>
- The first comprehensive benchmark for MLLM-driven UAV agents in embodied search and rescue, with four high-fidelity open environments built from real-world GIS data and 600 tasks modeled after real rescue cases.

<div class="bibtex" markdown="0" hidden><button class="bib-copy" type="button">Copy</button><pre>@misc{zhang2026esarbenchbenchmarkagenticuav,
  title         = {ESARBench: A Benchmark for Agentic UAV Embodied Search and Rescue},
  author        = {Daoxuan Zhang and Ping Chen and Jianyi Zhou and Shuo Yang},
  year          = {2026},
  eprint        = {2605.01371},
  archivePrefix = {arXiv},
  primaryClass  = {cs.RO},
  url           = {https://arxiv.org/abs/2605.01371}
}</pre></div>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">2026.02</div><img src='images/INFUSE.png' alt="Inject Once Survive Later: a backdoor injected into a vision-language-action model persists through downstream fine-tuning" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Inject Once Survive Later: Backdooring Vision-Language-Action Models to Persist Through Downstream Fine-tuning](https://arxiv.org/pdf/2602.00500)

**Jianyi Zhou**, Yujie Wei, Ruichen Zhen, Bo Zhao, Xiaobo Xia, Rui Shao, Xiu Su, Shuo Yang

*Harbin Institute of Technology, Shenzhen; Meituan Academy of Robotics; Shanghai Jiaotong University; National University of Singapore; Central South University*

[**Paper**](https://arxiv.org/pdf/2602.00500) / <button class="bib-btn" type="button" aria-expanded="false">BibTeX</button> <span class="cite-count" data-paper-id="_1fbIXsAAAAJ:u-x6o8ySG0sC" hidden></span>
- Research on backdoor attacks and security vulnerabilities in vision-language-action models for embodied AI systems.

<div class="bibtex" markdown="0" hidden><button class="bib-copy" type="button">Copy</button><pre>@misc{zhou2026injectsurvivelaterbackdooring,
  title         = {Inject Once Survive Later: Backdooring Vision-Language-Action Models to Persist Through Downstream Fine-tuning},
  author        = {Jianyi Zhou and Yujie Wei and Ruichen Zhen and Bo Zhao and Xiaobo Xia and Rui Shao and Xiu Su and Shuo Yang},
  year          = {2026},
  eprint        = {2602.00500},
  archivePrefix = {arXiv},
  primaryClass  = {cs.RO},
  url           = {https://arxiv.org/abs/2602.00500}
}</pre></div>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">2026.02</div><img src='images/Conla.png' alt="ConLA: contrastive latent action learning from human videos" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[ConLA: Contrastive Latent Action Learning from Human Videos for Robotic Manipulation](https://arxiv.org/pdf/2602.00557)

Weisheng Dai, Kai Lan, **Jianyi Zhou**, Bo Zhao, Xiu Su, Junwen Tong, Weili Guan, Shuo Yang

*Harbin Institute of Technology, Shenzhen; ZTE Corporation; Shanghai Jiao Tong University; Central South University*

[**Paper**](https://arxiv.org/pdf/2602.00557) / <button class="bib-btn" type="button" aria-expanded="false">BibTeX</button> <span class="cite-count" data-paper-id="_1fbIXsAAAAJ:u5HHmVD_uO8C" hidden></span>
- Contrastive latent action learning framework for robotic manipulation from human demonstration videos.

<div class="bibtex" markdown="0" hidden><button class="bib-copy" type="button">Copy</button><pre>@misc{dai2026conlacontrastivelatentaction,
  title         = {ConLA: Contrastive Latent Action Learning from Human Videos for Robotic Manipulation},
  author        = {Weisheng Dai and Kai Lan and Jianyi Zhou and Bo Zhao and Xiu Su and Junwen Tong and Weili Guan and Shuo Yang},
  year          = {2026},
  eprint        = {2602.00557},
  archivePrefix = {arXiv},
  primaryClass  = {cs.RO},
  url           = {https://arxiv.org/abs/2602.00557}
}</pre></div>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">2025.08</div><img src='images/kfc-agent.png' alt="KFC-Agent multi-turn Linux kernel crash repair agent" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[KFC-Agent: Kernel Fault Corrector-Agent for Automated Linux Kernel Crash Repair](https://github.com/oscomp/first-prize-osf2025-LLM-based-kdump-analysis/tree/main)

Qin Yuhuai, **Jianyi Zhou**, Yue Liang

*Harbin Institute of Technology, Shenzhen*

[**Code Repository**](https://github.com/oscomp/first-prize-osf2025-LLM-based-kdump-analysis/tree/main)
- A multi-turn agent that explores crash reports, kernel source code, and execution feedback through an interactive Docker/SWE-ReX environment instead of generating a patch from a single long context.
- Combines extensible tools with trace-based call-graph retrieval, a Planner built from historical crash reports and developer discussions, and a Memory module for reusable debugging experience.
- On kbench with DeepSeek-V3 and four patches, KFC-Agent reaches 60.22% execution success, compared with 6.45% for kGym; its per-instance cost is $0.28.
</div>
</div>

# Honors and Awards
- *2025.12* National Scholarship (国家奖学金)
- *2025.08* National College Student Operating System Competition - First Prize (全国大学生操作系统大赛一等奖)
- *2025.05* Mathematical Contest in Modeling (MCM/ICM) - Nominated for Outstanding Winner (Top 1.4% globally), Team Leader

# Education
- *2026.09 - 2029.06 (Expected)*, Ph.D. student at Harbin Institute of Technology, Shenzhen, advised by Prof. [Shuo Yang](https://homepage.hit.edu.cn/yangshuohit?lang=zh)
- *2022.09 - 2026.06*, B.Eng. in Computer Science and Technology, Harbin Institute of Technology, Shenzhen

# Research Experience
- *2025.01 - Present*, Research Intern in the group led by Prof. [Shuo Yang](https://homepage.hit.edu.cn/yangshuohit?lang=zh) at Harbin Institute of Technology, Shenzhen, focusing on tactile sensing and embodied AI
