(function (root) {
  'use strict';
  root.DevUIStrings = {
    zh: {
      title: '芯理 DeviceLab', subtitle: '半导体器件物理', library: '主题库',
      skip: '跳到正文', language: '界面语言', search: '搜索中文、英文或主题 ID',
      category: '按类别', timeline: '按年代', learning: '学习路径',
      topics: n => n + ' 个主题', decade: n => n + ' 年代', noResults: '没有匹配的主题。',
      levels: ['入门', '核心', '进阶'], kinds: { concept: '概念', device: '器件', effect: '效应' },
      intro: '从载流子与能带出发，通过交互实验、公式和通俗讲解，探索半导体器件怎样工作。',
      browse: '按类别探索', suggested: '推荐学习路线', lab: '交互实验',
      labPending: '交互实验制作中', textPending: '讲解撰写中',
      analogy: '通俗理解', principle: '工作原理', equations: '核心公式', meaning: '含义',
      symbol: '符号', unit: '单位', derivation: '推导', example: '算例', numbers: '典型数值',
      history: '历史', applications: '应用', misconceptions: '常见误区', quiz: '测验',
      correct: '回答正确。', incorrect: '再想一想。', prereq: '先读', related: '相关',
      credits: '动画 Claude · 代码 Codex · 文字 Antigravity'
    },
    en: {
      title: '芯理 DeviceLab', subtitle: 'Semiconductor Device Physics', library: 'Topic library',
      skip: 'Skip to content', language: 'Interface language', search: 'Search in Chinese, English, or by ID',
      category: 'Category', timeline: 'Timeline', learning: 'Learning path',
      topics: n => n + (n === 1 ? ' topic' : ' topics'), decade: n => n + 's', noResults: 'No matching topics.',
      levels: ['Introductory', 'Core', 'Advanced'], kinds: { concept: 'Concept', device: 'Device', effect: 'Effect' },
      intro: 'Explore how semiconductor devices work, from carriers and energy bands to transistors, with interactive labs, equations, and plain-language explanations.',
      browse: 'Browse categories', suggested: 'Suggested path', lab: 'Interactive lab',
      labPending: 'Interactive lab in development', textPending: 'Text pending',
      analogy: 'Intuition', principle: 'Principle', equations: 'Key equations', meaning: 'Meaning',
      symbol: 'Symbol', unit: 'Unit', derivation: 'Derivation', example: 'Worked example', numbers: 'Typical values',
      history: 'History', applications: 'Applications', misconceptions: 'Misconceptions', quiz: 'Quiz',
      correct: 'Correct.', incorrect: 'Try again.', prereq: 'Read first', related: 'Related',
      credits: 'Animation Claude · Code Codex · Text Antigravity'
    }
  };
})(window);
