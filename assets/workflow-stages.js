const videoStages = {
  geometry: {
    label: '几何处理',
    src: 'assets/videos/geometry-processing.mp4?v=20261125',
    poster: 'assets/images/geometry-processing-poster.jpg',
    skipStart: 0,
    description: '几何处理｜仿真前处理辅助：在已支持的格式和验证场景内，解析几何与装配、检查基础质量，并给出部件角色与处理建议。'
  },
  mesh: {
    label: '网格生成',
    src: 'assets/videos/mesh-generation.mp4?v=20261125',
    poster: 'assets/images/mesh-generation-poster.jpg',
    skipStart: 0.08,
    description: '网格生成｜根据几何特征与规则建议网格方案，在适用场景中调用已接入工具生成网格并检查质量。'
  },
  solve: {
    label: '配置求解',
    src: 'assets/videos/simulation-solving.mp4?v=20261125',
    poster: 'assets/images/simulation-solving-poster.jpg',
    skipStart: 0.08,
    description: '配置求解｜匹配求解器参数、定义材料本构，调度计算资源、监控进程并提交任务；异常时定位中断根因，分析报错并给出修正建议。'
  },
  visualize: {
    label: '可视化',
    src: 'assets/videos/visualization.mp4?v=20261125',
    poster: 'assets/images/visualization-poster.jpg',
    skipStart: 0.08,
    description: '可视化｜整理关键结果并生成云图与图表，帮助工程师快速检查和解读结果。'
  },
  report: {
    label: '报告预览',
    src: 'assets/videos/report-preview.mp4?v=20261125',
    poster: 'assets/images/report-preview-poster.jpg',
    skipStart: 0.08,
    description: '报告预览｜汇总模型、设置、执行过程与关键结果，生成结构化报告供工程师审核。'
  }
};
