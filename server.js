const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));

// --- DỮ LIỆU CÂU HỎI VÀ LINK ĐÁP ÁN (CẬP NHẬT MỚI NHẤT) ---
const questionsData = {
    round1: {
        1: [
            { text: "Gói 1 - Câu 1: Em hãy cho biết bình đẳng giới là gì?", link: "https://docs.google.com/presentation/d/1pRL_5lJFILcWDTUosvfzNWIlnPu5y374xXS9L-I5iVY/edit?slide=id.p2#slide=id.p2" },
            { text: "Gói 1 - Câu 2: Em hãy cho biết kết hôn là gì?", link: "https://docs.google.com/presentation/d/1pRL_5lJFILcWDTUosvfzNWIlnPu5y374xXS9L-I5iVY/edit?slide=id.p4#slide=id.p4" },
            { text: "Gói 1 - Câu 3: Em hãy cho biết điều kiện để được kết hôn là gì?", link: "https://docs.google.com/presentation/d/1pRL_5lJFILcWDTUosvfzNWIlnPu5y374xXS9L-I5iVY/edit?slide=id.p6#slide=id.p6" },
            { text: "Gói 1 - Câu 4: Em hãy cho biết xâm hại tình dục trẻ em là gì?", link: "https://docs.google.com/presentation/d/1pRL_5lJFILcWDTUosvfzNWIlnPu5y374xXS9L-I5iVY/edit?slide=id.p8#slide=id.p8" },
            { text: "Gói 1 - Câu 5: Em hãy cho biết mục tiêu cơ bản giảm thiểu tình trạng tảo hôn và hôn nhân cận huyết thống của Chương trình mục tiêu quốc gia phát triển kinh tế - xã hội vùng đồng bào DTTS và MN đến năm 2025 là gì?", link: "https://docs.google.com/presentation/d/1pRL_5lJFILcWDTUosvfzNWIlnPu5y374xXS9L-I5iVY/edit?slide=id.p10#slide=id.p10" }
        ],
        2: [
            { text: "Gói 2 - Câu 1: Em hãy cho biết mục tiêu của bình đẳng giới là gì?", link: "https://docs.google.com/presentation/d/1OSamo7sV56UkHLtIH1LjyVoBRiTgRl5C_ILkxcTybPw/edit?slide=id.p2#slide=id.p2" },
            { text: "Gói 2 - Câu 2: Em hãy cho biết thế nào là hôn nhân cận huyết thống?", link: "https://docs.google.com/presentation/d/1OSamo7sV56UkHLtIH1LjyVoBRiTgRl5C_ILkxcTybPw/edit?slide=id.p4#slide=id.p4" },
            { text: "Gói 2 - Câu 3: Em hãy cho biết tảo hôn là gì?", link: "https://docs.google.com/presentation/d/1OSamo7sV56UkHLtIH1LjyVoBRiTgRl5C_ILkxcTybPw/edit?slide=id.p6#slide=id.p6" },
            { text: "Gói 2 - Câu 4: Em hãy cho biết xâm hại trẻ em là gì?", link: "https://docs.google.com/presentation/d/1OSamo7sV56UkHLtIH1LjyVoBRiTgRl5C_ILkxcTybPw/edit?slide=id.p8#slide=id.p8" },
            { text: "Gói 2 - Câu 5: Em hãy cho biết đối tượng thực hiện nội dung giảm thiểu tình trạng tảo hôn và hôn nhân cận huyết thống của Chương trình mục tiêu quốc gia phát triển kinh tế - xã hội vùng đồng bào DTTS và MN đến năm 2025 là gì?", link: "https://docs.google.com/presentation/d/1OSamo7sV56UkHLtIH1LjyVoBRiTgRl5C_ILkxcTybPw/edit?slide=id.p10#slide=id.p10" }
        ],
        3: [
            { text: "Gói 3 - Câu 1: Em hãy cho biết Phân biệt đối xử về giới là gì?", link: "https://docs.google.com/presentation/d/1JyOUjg8YVw_pN9-rOzRSduhwwnsEH7Llg05Xq-jzjl0/edit?slide=id.p2#slide=id.p2" },
            { text: "Gói 3 - Câu 2: Em hãy cho biết thế nào là kết hôn trái pháp luật?", link: "https://docs.google.com/presentation/d/1JyOUjg8YVw_pN9-rOzRSduhwwnsEH7Llg05Xq-jzjl0/edit?slide=id.p4#slide=id.p4" },
            { text: "Gói 3 - Câu 3: Em hãy cho biết những tác hại của tảo hôn?", link: "https://docs.google.com/presentation/d/1JyOUjg8YVw_pN9-rOzRSduhwwnsEH7Llg05Xq-jzjl0/edit?slide=id.p6#slide=id.p6" },
            { text: "Gói 3 - Câu 4: Em hãy cho biết quyền được giáo dục, học tập và phát triển năng khiếu của trẻ em gồm những nội dung gì?", link: "https://docs.google.com/presentation/d/1JyOUjg8YVw_pN9-rOzRSduhwwnsEH7Llg05Xq-jzjl0/edit?slide=id.p8#slide=id.p8" },
            { text: "Gói 3 - Câu 5: Em hãy cho biết nội dung công tác truyền thông giảm thiểu tình trạng tảo hôn và hôn nhân cận huyết thống của Chương trình mục tiêu quốc gia phát triển kinh tế - xã hội vùng đồng bào DTTS và MN đến năm 2025 gồm những nội dung gì?", link: "https://docs.google.com/presentation/d/1JyOUjg8YVw_pN9-rOzRSduhwwnsEH7Llg05Xq-jzjl0/edit?slide=id.p10#slide=id.p10" }
        ],
        4: [
            { text: "Gói 4 - Câu 1: Em hãy cho biết các hành vi bị nghiêm cấm trong bình đẳng giới?", link: "https://docs.google.com/presentation/d/1E9Kr1GQdutPl8drR2MSvJbcyP5GlNWyhri4QecZlCHY/edit?slide=id.p2#slide=id.p2" },
            { text: "Gói 4 - Câu 2: Em hãy cho biết những tác hại của hôn nhân cận huyết thống?", link: "https://docs.google.com/presentation/d/1E9Kr1GQdutPl8drR2MSvJbcyP5GlNWyhri4QecZlCHY/edit?slide=id.p4#slide=id.p4" },
            { text: "Gói 4 - Câu 3: Em hãy cho biết hành vi tảo hôn, tổ chức tảo hôn bị xử phạt vi phạm hành chính như thế nào?", link: "https://docs.google.com/presentation/d/1E9Kr1GQdutPl8drR2MSvJbcyP5GlNWyhri4QecZlCHY/edit?slide=id.p6#slide=id.p6" },
            { text: "Gói 4 - Câu 4: Em hãy cho biết nội dung của hoạt động Mô hình tại các xã/trường có tỷ lệ tảo hôn và hôn nhân cận huyết thống cao của Chương trình mục tiêu quốc gia phát triển kinh tế - xã hội vùng đồng bào DTTS và MN đến năm 2025 gồm những nội dung gì?", link: "https://docs.google.com/presentation/d/1E9Kr1GQdutPl8drR2MSvJbcyP5GlNWyhri4QecZlCHY/edit?slide=id.p8#slide=id.p8" },
            { text: "Gói 4 - Câu 5: Em hãy cho biết bổn phận của trẻ em đối với gia đình gồm những nội dung gì?", link: "https://docs.google.com/presentation/d/1E9Kr1GQdutPl8drR2MSvJbcyP5GlNWyhri4QecZlCHY/edit?slide=id.p10#slide=id.p10" }
        ],
        5: [
            { text: "Gói 5 - Câu 1: Em hãy cho biết bình đẳng giới trong đời sống xã hội và gia đình gồm những lĩnh vực nào?", link: "https://docs.google.com/presentation/d/1zC33Lhd6emBnioojoIxl1dlzS3mIpUW_j6FppxudPVg/edit?slide=id.p2#slide=id.p2" },
            { text: "Gói 5 - Câu 2: Em hãy cho biết người phạm tội loạn luân sẽ bị xử lý hình sự như thế nào?", link: "https://docs.google.com/presentation/d/1zC33Lhd6emBnioojoIxl1dlzS3mIpUW_j6FppxudPVg/edit?slide=id.p4#slide=id.p4" },
            { text: "Gói 5 - Câu 3: Em hãy cho biết pháp luật quy định tội tổ chức tảo hôn bị xử lý hình sự thế nào?", link: "https://docs.google.com/presentation/d/1zC33Lhd6emBnioojoIxl1dlzS3mIpUW_j6FppxudPVg/edit?slide=id.p6#slide=id.p6" },
            { text: "Gói 5 - Câu 4: Em hãy cho biết mục đích của hoạt động truyền thông giảm thiểu tình trạng tảo hôn và hôn nhân cận huyết thống theo Thông tư số 05/2025/TT-BDTTG?", link: "https://docs.google.com/presentation/d/1zC33Lhd6emBnioojoIxl1dlzS3mIpUW_j6FppxudPVg/edit?slide=id.p8#slide=id.p8" },
            { text: "Gói 5 - Câu 5: Em hãy cho biết bổn phận của trẻ em đối với cộng đồng, xã hội gồm những nội dung gì?", link: "https://docs.google.com/presentation/d/1zC33Lhd6emBnioojoIxl1dlzS3mIpUW_j6FppxudPVg/edit?slide=id.p10#slide=id.p10" }
        ]
    },
    // Vòng 2: Danh sách câu hỏi chung
    round2: [
        { text: "Câu 1: Tình bạn là gì?", link: "https://docs.google.com/presentation/d/1xo0fU7R9og-_S3t0kUOBOMTQta0LNrRhR6LzpdYj-zU/edit?slide=id.p3#slide=id.p3" },
        { text: "Câu 2: Thế nào là một tình bạn tốt?", link: "https://docs.google.com/presentation/d/1xo0fU7R9og-_S3t0kUOBOMTQta0LNrRhR6LzpdYj-zU/edit?slide=id.p5#slide=id.p5" },
        { text: "Câu 3: Tình bạn không tốt trong độ tuổi VTN biểu hiện ở những dấu hiệu nào?", link: "https://docs.google.com/presentation/d/1xo0fU7R9og-_S3t0kUOBOMTQta0LNrRhR6LzpdYj-zU/edit?slide=id.p7#slide=id.p7" },
        { text: "Câu 4: Em hãy trình bày những đặc điểm cơ bản của dân tộc Việt Nam? Nêu ngắn gọn những đặc điểm đó?", link: "https://docs.google.com/presentation/d/1xo0fU7R9og-_S3t0kUOBOMTQta0LNrRhR6LzpdYj-zU/edit?slide=id.p9#slide=id.p9" },
        { text: "Câu 5: Các bệnh lây truyền qua đường tình dục có những biến chứng như thế nào?", link: "https://docs.google.com/presentation/d/1xo0fU7R9og-_S3t0kUOBOMTQta0LNrRhR6LzpdYj-zU/edit?slide=id.p10#slide=id.p10" }
    ]
};

// --- HÀM KHỞI TẠO TRẠNG THÁI GỐC ---
function getInitialState() {
    return {
        currentRound: 1,        
        screen: 'R1_SELECT',    
        
        disabledPacks: [],      
        currentPackId: null,
        currentQuestionIdx: 0,
        isLastQuestion: false,
        
        r2QuestionIdx: 0,

        question: null,          
        isQuestionHidden: true,
        timer: 0,
        isRunning: false,       
        phase: 'IDLE',          
        winner: null,
        canBuzz: false,
        
        // Danh sách đội đã chọn (để khóa không cho người khác chọn trùng)
        takenTeams: [] 
    };
}

let gameState = getInitialState();
let timerInterval = null;

io.on('connection', (socket) => {
    socket.emit('update_state', gameState);

    socket.on('host_reset_game', () => {
        clearInterval(timerInterval);
        gameState = getInitialState();
        io.emit('reset_game');
    });

    // Xử lý đăng ký đội
    socket.on('team_register', (teamName) => {
        if (!gameState.takenTeams.includes(teamName)) {
            gameState.takenTeams.push(teamName);
            io.emit('update_state', gameState);
        }
    });

    socket.on('host_change_round', (round) => {
        clearInterval(timerInterval);
        gameState.currentRound = round;
        gameState.winner = null;
        gameState.isRunning = false;
        gameState.timer = 0;
        
        gameState.isQuestionHidden = true; 
        gameState.canBuzz = false;
        
        if (round === 1) {
            gameState.screen = 'R1_SELECT'; 
            gameState.question = null;
        } else {
            gameState.screen = 'R2_QUESTION'; 
            gameState.r2QuestionIdx = 0;
            gameState.question = questionsData.round2[0];
            gameState.timer = 60;
        }
        io.emit('update_state', gameState);
    });

    socket.on('select_pack', (packId) => {
        if (gameState.disabledPacks.includes(packId)) return;

        gameState.disabledPacks.push(packId); 
        gameState.currentPackId = packId;
        gameState.currentQuestionIdx = 0;
        
        gameState.question = questionsData.round1[packId][0];
        
        gameState.isQuestionHidden = true; 

        gameState.screen = 'R1_QUESTION';
        gameState.isLastQuestion = false;
        gameState.timer = 5; 
        gameState.phase = 'IDLE'; 
        gameState.winner = null;
        gameState.canBuzz = false;

        io.emit('update_state', gameState);
    });

    socket.on('host_show_question', () => {
        gameState.isQuestionHidden = false;
        io.emit('update_state', gameState);
    });

    socket.on('host_next_question', () => {
        clearInterval(timerInterval);
        gameState.winner = null;
        gameState.isRunning = false;
        gameState.phase = 'IDLE';
        gameState.canBuzz = false;
        gameState.isQuestionHidden = false; 

        if (gameState.currentRound === 1) {
            gameState.currentQuestionIdx++;
            const pack = questionsData.round1[gameState.currentPackId];
            if (gameState.currentQuestionIdx < pack.length) {
                gameState.question = pack[gameState.currentQuestionIdx];
                gameState.timer = 5;
                if (gameState.currentQuestionIdx === 4) gameState.isLastQuestion = true;
            }
        } else {
            gameState.r2QuestionIdx++;
            if (gameState.r2QuestionIdx < questionsData.round2.length) {
                gameState.question = questionsData.round2[gameState.r2QuestionIdx];
                gameState.timer = 60;
            } else {
                gameState.question = { text: "Đã hết câu hỏi Vòng 2", link: "" };
            }
        }
        io.emit('update_state', gameState);
    });

    socket.on('host_back_home', () => {
        gameState.screen = 'R1_SELECT';
        gameState.question = null;
        gameState.winner = null;
        gameState.canBuzz = false;
        io.emit('update_state', gameState);
    });

    socket.on('host_start_consult', () => { startTimer(5, 'CONSULT', false); });
    socket.on('host_start_steal', () => { startTimer(5, 'STEAL', true); });
    
    // Nút BẮT ĐẦU ở Vòng 2: Tính giờ 60s nhưng KHÔNG cho bấm chuông (false)
    socket.on('host_start_r2', () => { 
        startTimer(60, 'NORMAL', false); 
    });
    
    // Nút 2 phút trả lời cho Vòng 1
    socket.on('host_start_r1_answer_timer', () => {
        startTimer(120, 'ANSWER_R1', false); 
    });

    socket.on('team_buzz', (teamName) => {
        if (gameState.canBuzz && !gameState.winner) {
            clearInterval(timerInterval);
            gameState.isRunning = false;
            gameState.canBuzz = false;
            gameState.winner = teamName;
            io.emit('update_state', gameState);
            io.emit('play_sound', 'winner');
        }
    });

    // Logic reset timer (có hỗ trợ tham số explicitTime)
    socket.on('host_reset_timer', (explicitTime) => {
        clearInterval(timerInterval);
        gameState.isRunning = false;
        gameState.winner = null;
        gameState.canBuzz = false;
        
        if (explicitTime) {
             gameState.timer = explicitTime;
        } else {
            if (gameState.currentRound === 2) gameState.timer = 60;
            else gameState.timer = 5;
        }
        io.emit('update_state', gameState);
    });
});

function startTimer(seconds, phase, initialCanBuzz) {
    clearInterval(timerInterval);
    gameState.timer = seconds;
    gameState.phase = phase;
    gameState.isRunning = true;
    gameState.winner = null;
    gameState.canBuzz = initialCanBuzz; 
    io.emit('update_state', gameState);

    timerInterval = setInterval(() => {
        gameState.timer--;
        io.emit('timer_tick', gameState.timer);

        if (gameState.timer <= 0) {
            clearInterval(timerInterval);
            gameState.timer = 0;
            gameState.isRunning = false;
            
            gameState.canBuzz = false;
            // Phát âm thanh khi hết giờ
            if (phase === 'STEAL' || phase === 'NORMAL' || phase === 'CONSULT' || phase === 'ANSWER_R1') {
                 io.emit('play_sound', 'timeout'); 
            }
            io.emit('update_state', gameState);
        }
    }, 1000);
}

const PORT = process.env.PORT || 3001;
http.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Server đang chạy tại cổng ${PORT}`);
    const { networkInterfaces } = require('os');
    const nets = networkInterfaces();
    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            if (net.family === 'IPv4' && !net.internal) {
                console.log(`👉 IP mạng LAN: http://${net.address}:${PORT}`);
            }
        }
    }
});