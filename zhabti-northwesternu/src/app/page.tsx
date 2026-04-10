"use client";

import { useMemo, useState } from "react";

type Option = {
  key: string;
  text: string;
  score: number;
};

type Question = {
  id: number;
  text: string;
  options: Option[];
};

const questions: Question[] = [
  {
    id: 1,
    text: "谈恋爱谈了半年后，你发现不是很喜欢对方了，你倾向于",
    options: [
      { key: "A", text: "果断分手", score: 3 },
      { key: "B", text: "再硬撑一段时间再分手", score: 2 },
      { key: "C", text: "再撑很长时间尝试重新喜欢起来", score: 1 }
    ]
  },
  {
    id: 2,
    text: "当你面对别人对你的负面评价时，你倾向于",
    options: [
      { key: "A", text: "比较重视别人的看法，认真反思自己", score: 1 },
      { key: "B", text: "先做好自己，不被评价轻易左右", score: 3 },
      { key: "C", text: "立刻找对方理论，想要说清楚", score: 2 }
    ]
  },
  {
    id: 3,
    text: "当你准备一场很难的面试、已经很累的时候，你倾向于",
    options: [
      { key: "A", text: "按照计划干完所有任务再休息", score: 3 },
      { key: "B", text: "先休息一下，再回来完成计划", score: 2 },
      { key: "C", text: "先放弃今日计划，明天再说", score: 1 }
    ]
  },
  {
    id: 4,
    text: "如果重新选择专业，你更看重",
    options: [
      { key: "A", text: "稳定性和现实回报", score: 3 },
      { key: "B", text: "兴趣和长期热爱", score: 2 },
      { key: "C", text: "家人或外界的期待", score: 1 }
    ]
  },
  {
    id: 5,
    text: "遇到一件你很想做但存在风险的事时，你更可能",
    options: [
      { key: "A", text: "评估后直接行动", score: 3 },
      { key: "B", text: "先观望一阵，再决定", score: 2 },
      { key: "C", text: "大概率放弃，避免出错", score: 1 }
    ]
  },
  {
    id: 6,
    text: "在人际关系里，你通常更像",
    options: [
      { key: "A", text: "边界清晰、拿得起放得下的人", score: 3 },
      { key: "B", text: "温和折中、尽量维持平衡的人", score: 2 },
      { key: "C", text: "容易心软、会顾虑很多的人", score: 1 }
    ]
  }
];

type Result = {
  title: string;
  tag: string;
  analysis: string;
};

function getResult(score: number): Result {
  if (score >= 16) {
    return {
      title: "高执行果断型",
      tag: "行动力强 / 决策清晰",
      analysis:
        "你的整体风格偏向果断和执行导向。面对关系、压力和选择时，你通常更愿意快速识别核心问题并采取行动，而不是长期停留在犹豫和情绪消耗里。这种类型往往具备比较强的边界感、自我驱动力和现实判断力。优势在于推进事情的效率高，不容易被外界拖住；需要注意的是，有时也可以适当给自己和他人留一点缓冲空间，避免因为推进过快而忽略复杂情境中的情绪层面。"
    };
  }

  if (score >= 11) {
    return {
      title: "平衡思考型",
      tag: "理性与情感并存",
      analysis:
        "你的风格更偏向平衡型。你既不会一味冲动，也不会长期停在原地，而是倾向于在行动前进行一定的评估，在关系和任务之间寻找相对稳妥的路径。这类人通常有不错的适应性，既能理解现实约束，也能照顾内在感受。你的优势是稳、准、不容易极端；但在一些必须快速决策的时刻，可能会因为想兼顾太多而略微拖延。"
    };
  }

  return {
    title: "谨慎敏感型",
    tag: "重感受 / 重安全感",
    analysis:
      "你的回答显示，你在做决定时更容易考虑关系、评价和潜在风险，也更在意情绪上的确定感和安全感。这样的特质并不代表弱，而是说明你在很多场景中更重视长期影响和他人感受。你的优势是细腻、共情力强、不轻易草率行动；需要留意的是，过度顾虑有时会让你在关键节点错失主动权。适当练习更明确地表达边界和需求，会让你的优势发挥得更稳定。"
  };
}

export default function HomePage() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const totalScore = useMemo(() => {
    return questions.reduce((sum, question) => {
      const selectedKey = answers[question.id];
      const selected = question.options.find((option) => option.key === selectedKey);
      return sum + (selected?.score ?? 0);
    }, 0);
  }, [answers]);

  const result = getResult(totalScore);

  const handleSelect = (questionId: number, optionKey: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionKey }));
  };

  const handleSubmit = () => {
    if (answeredCount !== questions.length) {
      alert("请先完成所有题目再提交。");
      return;
    }
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="page">
      <div className="container">
        <section className="hero">
          <div className="badge">调查问卷自动分析网页</div>
          <h1 className="title">Zhabti 测试样卷</h1>
          <p className="subtitle">
            这是一个可直接部署到 GitHub + Vercel 的简易问卷网页示例。用户完成题目后，系统会根据选项分数自动生成结果分析。
          </p>
          <p className="notice">
            版权：本测试由美国西北大学已毕业学生 Haoan 制定，以下为样卷，并非真实测试，结果不具备任何参考意义。
          </p>
        </section>

        {submitted && (
          <section className="card">
            <div className="resultHeader">
              <div>
                <div className="questionNumber">测试结果</div>
                <h2 className="questionText" style={{ marginBottom: 0 }}>
                  {result.title}
                </h2>
                <div className="resultTag">{result.tag}</div>
              </div>
              <div className="scoreBox">
                总分
                <strong>{totalScore}</strong>
                <span>满分 {questions.length * 3}</span>
              </div>
            </div>
            <div className="analysis">{result.analysis}</div>
          </section>
        )}

        {questions.map((question) => (
          <section className="card" key={question.id}>
            <div className="questionNumber">第 {question.id} 题</div>
            <h2 className="questionText">{question.text}</h2>
            <div className="options">
              {question.options.map((option) => {
                const checked = answers[question.id] === option.key;
                return (
                  <label
                    key={option.key}
                    className={`option ${checked ? "selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      checked={checked}
                      onChange={() => handleSelect(question.id, option.key)}
                    />
                    <span>
                      <strong>{option.key}. </strong>
                      {option.text}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>
        ))}

        <div className="stickyBar">
          <div className="actionBox">
            <div>
              <div className="progress">
                已完成 {answeredCount} / {questions.length} 题
              </div>
              <div style={{ color: "#6b7280", fontSize: 14, marginTop: 4 }}>
                全部完成后即可自动分析结果
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button className="secondaryBtn" onClick={handleReset}>
                重新开始
              </button>
              <button
                className="primaryBtn"
                onClick={handleSubmit}
                disabled={answeredCount !== questions.length}
              >
                提交并查看分析
              </button>
            </div>
          </div>
        </div>

        <div className="footerNote">
          你后续只需要修改题目、分数规则和分析文案，就能把它变成你的正式问卷网站。
        </div>
      </div>
    </main>
  );
}
