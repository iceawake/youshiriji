// 示例日记数据
const mockDiaryEntries = [
  {
    id: Date.now() - 86400000, // 昨天
    date: new Date(Date.now() - 86400000).toISOString(),
    title: "成功解决团队难题",
    content: "今天团队在项目中遇到了一个技术难题，大家讨论了很久都没有找到解决方案。我提出了一个创新的思路，通过重新设计数据流程来解决问题。最终方案获得了团队的认可，并成功实施。这让我意识到自己在创造性思维和解决问题方面的优势。",
    tags: ["解决问题能力", "创造性思维", "团队合作"],
    highlighted: true
  },
  {
    id: Date.now() - 172800000, // 前天
    date: new Date(Date.now() - 172800000).toISOString(),
    title: "主动帮助新同事",
    content: "新同事加入团队后遇到了一些适应问题，我主动花时间为他介绍工作流程和团队文化。通过耐心的指导，他很快就融入了团队并开始独立完成工作。这个过程让我发现自己乐于助人的品质和良好的沟通能力。",
    tags: ["同理心", "沟通能力", "团队合作"],
    highlighted: false
  },
  {
    id: Date.now() - 259200000, // 大前天
    date: new Date(Date.now() - 259200000).toISOString(),
    title: "高效完成紧急任务",
    content: "今天收到了一个紧急任务，需要在下班前完成一份重要报告。我迅速制定了工作计划，合理分配时间，专注高效地完成了任务，并且质量得到了领导的肯定。这体现了我的执行力和时间管理能力。",
    tags: ["执行力", "目标导向", "专注力"],
    highlighted: true
  }
];

export default mockDiaryEntries;