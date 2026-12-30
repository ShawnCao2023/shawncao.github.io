export type Publication = {
  slug: string;
  title: string;
  year: number;
  venue: string;
  source: "arXiv" | "IEEE" | "DOI";
  url: string;
  coauthors: string;
  topics: string[];
  summary?: string;
  localPaper?: string;
};

export const publications: Publication[] = [
  {
    coauthors:
      "Linyi Gu, JunChen Mu, Qian Zhang, Qi Song, Chunxiao Liu, Cong Qiu",
    topics: ["Robotics", "Motion Planning"],
    slug: "2021-11-01-paper-title-number-2",
    title:
      "Autonomous Underwater Vehicle-Manipulator Systems Path Planning with RRTAUVMS Algorithm",
    year: 2021,
    venue: "arXiv",
    source: "arXiv",
    url: "https://arxiv.org/abs/2109.05208",
    summary:
      "RRTAUVMS combines a rapidly exploring random tree with the kinematics of an underwater vehicle and its robotic arm. It samples joint configurations while steering the tree toward a goal in the workspace, improving planning efficiency compared with standard RRT.",
    localPaper: "files/rrtuvms.pdf",
  },
  {
    coauthors: "Huiyun Li, Chunxiao Liu, Cong Qiu",
    topics: ["Vehicle Dynamics", "Deep Learning"],
    slug: "2021-07-01-paper-title-number-1",
    title:
      "Vehicle Longitudinal and Lateral Dynamics Modeling by Deep Neural Network",
    year: 2021,
    venue:
      "2021 IEEE International Conference on Real-time Computing and Robotics (RCAR)",
    source: "IEEE",
    url: "https://ieeexplore.ieee.org/document/9517624",
  },
  {
    coauthors: "Linyi Gu, Hongxiang Qiu, Chengdong Lai, Yanan Qin",
    topics: ["Robotics", "Control"],
    slug: "2017-11-01-paper-title-number-1",
    title:
      "Continuous Nonsingular Terminal Sliding Mode Contouring Control of Manipulator Based on Time Delay Estimation",
    year: 2017,
    venue:
      "Proceedings of the Institution of Mechanical Engineers, Part I: Journal of Systems and Control Engineering",
    source: "DOI",
    url: "https://doi.org/10.1177/0959651817731250",
  },
  {
    coauthors:
      "Linyi Gu, Yaoyao Wang, Yihong Xu, Qingxun Di, Cunxin Cheng, Liangchun Wang",
    topics: ["Robotics", "Control"],
    slug: "2017-02-01-paper-title-number-1",
    title:
      "Stability Analysis of Virtual Passive Actuator with Time Delay and Parameter Uncertainties",
    year: 2017,
    venue:
      "Proceedings of the Institution of Mechanical Engineers, Part I: Journal of Systems and Control Engineering",
    source: "DOI",
    url: "https://doi.org/10.1177/0959651816683063",
  },
];
