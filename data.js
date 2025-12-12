const gameData = [
    // 單字部分 (您的清單)
    { en: "difficulty", zh: "困難", type: "match" },
    { en: "difficult", zh: "困難的", type: "match" },
    { en: "otherwise", zh: "否則；不然", type: "match" },
    { en: "aware", zh: "知道的；意識到的", type: "match" },
    { en: "eventually", zh: "最後；終於", type: "match" },
    { en: "eventual", zh: "最終的", type: "match" },
    { en: "confirm", zh: "確認", type: "match" },
    { en: "scared", zh: "害怕的", type: "match" },
    { en: "scare", zh: "使害怕", type: "match" },
    { en: "approach", zh: "靠近；接近", type: "match" },
    { en: "shelter", zh: "收容所；避難所", "type": "match" },
    { en: "crowded", zh: "擁擠的", type: "match" },
    { en: "forever", zh: "永遠", type: "match" },
    { en: "terrified", zh: "受到驚嚇的", type: "match" },
    { en: "terrify", zh: "使驚嚇", type: "match" },
    { en: "exhausted", zh: "精疲力竭的", type: "match" },
    { en: "exhaust", zh: "使精疲力竭", type: "match" },
    { en: "awake", zh: "醒來", type: "match" },
    { en: "adopt", zh: "領養", type: "match" },
    { en: "blessing", zh: "幸運的事；祝福", type: "match" },
    // 片語部分 (您的清單)
    { en: "used to", zh: "過去經常……", type: "match" },
    { en: "take care of", zh: "照顧", type: "match" },
    { en: "at first", zh: "起初", type: "match" },
    { en: "not ... anymore", zh: "不再……", type: "match" },
    { en: "all of a sudden", zh: "突然", type: "match" },
    { en: "at last", zh: "最後；終於", type: "match" },
    { en: "nod off", zh: "打瞌睡", type: "match" },
    // 加入特殊事件格 (讓遊戲更有趣)
    { en: "Bonus!", zh: "獎勵格：前進 2 步！", type: "event" },
    { en: "Penalty!", zh: "懲罰格：後退 1 步！", type: "event" },
    { en: "Free Turn", zh: "免費回合：再擲一次骰子", type: "event" },
    { en: "Lucky Draw", zh: "幸運抽獎：獲得額外機會卡！", type: "event" },
    { en: "Review Time", zh: "複習時間：本回合休息，複習上週單字", type: "event" }
];

// 將單字和事件資料重複組合，以填滿棋盤格子 (共 45 格挑戰/事件 + 1 格起點 = 46 格)
// 確保遊戲長度足夠
const challengeTiles = [
    // 第一組完整的資料
    ...gameData, 
    // 第二組資料 (去除事件，只保留單字配對，確保挑戰密度)
    ...gameData.filter(item => item.type === 'match')
];