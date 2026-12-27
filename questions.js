// 專門存放所有預先做好的考題與培訓內容
// 以後要改題目、加題目、改及格分數或改培訓文字，只要改這個檔案就好！

window.EXAM_MODULES = {
  conductor: {
    id: "conductor",
    title: "列車長",
    passScore: 1, // 及格答對題數（改這裡就能調整門檻）
    questions: [
      {
        q: "【範例題】列車長在關門前應確認什麼事項？",
        options: ["確認月台與車門淨空無旅客夾傷風險", "直接關門不用看", "先關燈再開車"],
        answer: 0 // 0 代表第一個選項，1 代表第二個，依此類推
      },
      {
        q: "【範例題】發現車廂內有旅客異常狀況時應優先怎麼做？",
        options: ["忽略不管", "依規定回報行控中心並進行處理", "直接下車離開"],
        answer: 1
      }
    ],
    trainingContent: "（這裡放「列車長」的培訓教材內容、連結或操作流程說明。只有通過上方考試後才會顯示。）"
  },

  driver: {
    id: "driver",
    title: "駕駛員",
    passScore: 1,
    questions: [
      {
        q: "【範例題】發車前駕駛員應完成哪一項基本確認？",
        options: ["號誌與車門閉鎖指示正常", "音響開最大聲", "不用確認直接加速"],
        answer: 0
      }
    ],
    trainingContent: "（這裡放「駕駛員」的培訓教材內容。只有通過上方考試後才會顯示。）"
  },

  station: {
    id: "station",
    title: "站務員",
    passScore: 1,
    questions: [
      {
        q: "【範例題】遇到旅客詢問路線資訊時，站務員應保持何種態度？",
        options: ["冷漠不理", "耐心且清楚地協助指引", "直接請旅客自己查"],
        answer: 1
      }
    ],
    trainingContent: "（這裡放「站務員」的培訓教材內容。只有通過上方考試後才會顯示。）"
  },

  educator: {
    id: "educator",
    title: "教育專員",
    passScore: 1,
    questions: [
      {
        q: "【範例題】教育專員在進行新人考核時，必須遵守哪個流程？",
        options: ["先培訓再考試", "先考試通過後再開放培訓", "隨便跳過都可以"],
        answer: 1
      }
    ],
    trainingContent: "（這裡放「教育專員」的培訓教材內容，僅供人事副主管、人事主管及創辦層級管理發布。）"
  }
};
