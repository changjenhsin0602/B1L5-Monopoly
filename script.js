// 總格子數 (基於您的資料重複，總共 46 格)
const BOARD_SIZE = challengeTiles.length + 1; 
let currentPlayerPosition = 1; // 從第 1 格開始
let isRolling = false; // 防止連續擲骰子
let isMusicPlaying = false; // 追蹤音樂狀態

const gameBoard = document.getElementById('gameBoard');
const rollDiceBtn = document.getElementById('rollDiceBtn');
const diceResultDiv = document.getElementById('diceResult');
const playerStatusDiv = document.getElementById('playerStatus');
const challengeModal = document.getElementById('challengeModal');
const englishWordDiv = document.getElementById('englishWord');
const optionsContainer = document.getElementById('optionsContainer');
const feedbackDiv = document.getElementById('feedback');

// 音樂相關元素
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggleBtn = document.getElementById('musicToggleBtn');


// --- 音樂播放功能 ---
function toggleMusic() {
    if (isMusicPlaying) {
        backgroundMusic.pause();
        isMusicPlaying = false;
        musicToggleBtn.textContent = '🔇 開/關音樂';
    } else {
        // 嘗試播放音樂
        backgroundMusic.volume = 0.5; // 設定音量為 50%
        backgroundMusic.play().then(() => {
            isMusicPlaying = true;
            musicToggleBtn.textContent = '🔊 開/關音樂';
        }).catch(error => {
            console.log('音樂播放失敗 (使用者未互動):', error);
            // 提醒使用者瀏覽器需要互動才能播放音訊
            alert('請先進行一次點擊操作 (如擲骰子)，才能正常播放背景音樂。');
        });
    }
}

// --- 1. 初始化棋盤 ---
function initializeBoard() {
    gameBoard.innerHTML = '';
    
    // 建立 1 到 BOARD_SIZE 的所有格子
    for (let i = 1; i <= BOARD_SIZE; i++) {
        const tile = document.createElement('div');
        tile.classList.add('tile');
        tile.id = `tile-${i}`;
        tile.textContent = i; // 顯示格子的編號
        
        if (i === 1) {
            tile.classList.add('start');
            tile.textContent = 'START';
        } else if (i === BOARD_SIZE) {
            tile.classList.add('end');
            tile.textContent = 'END!';
        } else {
            // 顯示挑戰內容的索引 (純文字顯示，學生知道這格有挑戰)
            const challengeIndex = i - 2; // 0-based 索引
            const tileData = challengeTiles[challengeIndex];
            if (tileData && tileData.type === 'match') {
                tile.innerHTML += `<br>挑戰`;
            } else if (tileData && tileData.type === 'event') {
                 tile.innerHTML += `<br>事件`;
            }
        }
        gameBoard.appendChild(tile);
    }
    
    // 建立棋子 (Player Token)
    const playerToken = document.createElement('div');
    playerToken.id = 'playerToken';
    playerToken.classList.add('player');
    document.getElementById('tile-1').appendChild(playerToken);
    updatePlayerStatus();
}

// --- 2. 擲骰子並移動 ---
function rollDice() {
    if (isRolling) return;
    isRolling = true;
    
    // 檢查並嘗試播放音樂 (確保在使用者互動後播放)
    if (!isMusicPlaying) {
        toggleMusic(); // 第一次擲骰子時嘗試播放音樂
    }

    const roll = Math.floor(Math.random() * 6) + 1; // 產生 1 到 6
    diceResultDiv.textContent = `點數: ${roll}`;
    
    // 禁用按鈕直到移動和挑戰完成
    rollDiceBtn.disabled = true;
    
    // 開始移動
    movePlayer(roll);
}

function movePlayer(steps) {
    const playerToken = document.getElementById('playerToken');
    
    let currentTile = document.getElementById(`tile-${currentPlayerPosition}`);
    let nextPosition = currentPlayerPosition;
    
    // 模擬棋子一步步移動
    let stepCount = 0;
    const interval = setInterval(() => {
        if (stepCount < steps) {
            nextPosition++;
            
            // 檢查是否超過終點
            if (nextPosition >= BOARD_SIZE) {
                nextPosition = BOARD_SIZE;
                clearInterval(interval);
                currentPlayerPosition = nextPosition;
                updatePlayerStatus();
                // 抵達終點，結束遊戲
                alert('恭喜您完成所有挑戰，抵達終點！');
                isRolling = false;
                rollDiceBtn.disabled = false;
                return;
            }
            
            // 視覺移動
            const targetTile = document.getElementById(`tile-${nextPosition}`);
            currentTile.removeChild(playerToken);
            targetTile.appendChild(playerToken);
            currentTile = targetTile;
            
            stepCount++;
        } else {
            // 移動完成
            clearInterval(interval);
            currentPlayerPosition = nextPosition;
            updatePlayerStatus();
            
            // 觸發挑戰或事件
            triggerTileAction();
        }
    }, 500); // 每 500ms 移動一步
}

// --- 3. 觸發格子事件 ---
function triggerTileAction() {
    const dataIndex = currentPlayerPosition - 2; // 調整為 0-based 索引
    if (dataIndex < 0 || dataIndex >= challengeTiles.length) {
        // 停留在起點或終點，不觸發挑戰
        isRolling = false;
        rollDiceBtn.disabled = false;
        return;
    }
    
    const tileData = challengeTiles[dataIndex];

    if (tileData.type === 'match') {
        // 觸發單字配對挑戰
        openChallengeModal(tileData);
    } else if (tileData.type === 'event') {
        // 觸發特殊事件
        handleEvent(tileData);
    }
}

// --- 4. 處理事件格 ---
function handleEvent(tileData) {
    alert(tileData.zh);
    
    // 完成事件後，恢復擲骰子
    isRolling = false;
    rollDiceBtn.disabled = false;
}

// --- 5. 處理配對挑戰 ---
function openChallengeModal(correctData) {
    englishWordDiv.textContent = correctData.en;
    optionsContainer.innerHTML = '';
    feedbackDiv.textContent = '';
    
    // 建立選項：從所有資料中隨機選擇 3 個錯誤選項 + 1 個正確選項
    const options = [correctData.zh];
    const allZh = gameData.map(item => item.zh);
    
    while (options.length < 4) {
        const randomZh = allZh[Math.floor(Math.random() * allZh.length)];
        if (!options.includes(randomZh)) {
            options.push(randomZh);
        }
    }
    
    // 隨機打亂選項
    options.sort(() => Math.random() - 0.5);
    
    options.forEach(option => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = option;
        btn.onclick = () => checkAnswer(option, correctData.zh);
        optionsContainer.appendChild(btn);
    });
    
    challengeModal.style.display = 'block'; // 顯示彈出視窗
}

function checkAnswer(selectedOption, correctAnswer) {
    if (selectedOption === correctAnswer) {
        feedbackDiv.textContent = '✅ 正確！繼續前進！';
        feedbackDiv.classList.add('correct');
        // 學生答對，可以關閉 Modal
        setTimeout(() => {
            challengeModal.style.display = 'none';
            isRolling = false;
            rollDiceBtn.disabled = false;
        }, 1000);
    } else {
        feedbackDiv.textContent = `❌ 錯誤。正確答案是: ${correctAnswer}`;
        feedbackDiv.classList.add('incorrect');
        // 學生答錯，在顯示答案後，恢復擲骰子
        setTimeout(() => {
            challengeModal.style.display = 'none';
            isRolling = false;
            rollDiceBtn.disabled = false;
        }, 3000);
    }
    
    // 答題後禁用所有選項按鈕
    document.querySelectorAll('.option-btn').forEach(btn => btn.disabled = true);
}


// --- 輔助功能 ---
function updatePlayerStatus() {
    playerStatusDiv.textContent = `目前位置: ${currentPlayerPosition} /