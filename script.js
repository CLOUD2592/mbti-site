// 전역 변수
let currentUser = null;
let currentQuestionIndex = 0;
let userAnswers = {};
let mbtiQuestions = [];
let mbtiDescriptions = {};

// MBTI 질문 데이터 (더 다양한 질문들)
const MBTI_QUESTIONS = [
    // E vs I (외향성 vs 내향성)
    {
        id: 1,
        question: "새로운 사람들과 만나는 것이 즐겁다",
        category: "EI",
        options: [
            { text: "매우 그렇다", score: 5, type: "E" },
            { text: "그렇다", score: 3, type: "E" },
            { text: "보통이다", score: 1, type: "E" },
            { text: "아니다", score: 3, type: "I" },
            { text: "매우 아니다", score: 5, type: "I" }
        ]
    },
    {
        id: 2,
        question: "혼자 있는 시간이 필요하다",
        category: "EI",
        options: [
            { text: "매우 그렇다", score: 5, type: "I" },
            { text: "그렇다", score: 3, type: "I" },
            { text: "보통이다", score: 1, type: "I" },
            { text: "아니다", score: 3, type: "E" },
            { text: "매우 아니다", score: 5, type: "E" }
        ]
    },
    {
        id: 3,
        question: "사람들과 함께 있을 때 에너지를 얻는다",
        category: "EI",
        options: [
            { text: "매우 그렇다", score: 5, type: "E" },
            { text: "그렇다", score: 3, type: "E" },
            { text: "보통이다", score: 1, type: "E" },
            { text: "아니다", score: 3, type: "I" },
            { text: "매우 아니다", score: 5, type: "I" }
        ]
    },
    {
        id: 4,
        question: "조용한 환경에서 집중이 잘 된다",
        category: "EI",
        options: [
            { text: "매우 그렇다", score: 5, type: "I" },
            { text: "그렇다", score: 3, type: "I" },
            { text: "보통이다", score: 1, type: "I" },
            { text: "아니다", score: 3, type: "E" },
            { text: "매우 아니다", score: 5, type: "E" }
        ]
    },
    {
        id: 5,
        question: "대화를 먼저 시작하는 편이다",
        category: "EI",
        options: [
            { text: "매우 그렇다", score: 5, type: "E" },
            { text: "그렇다", score: 3, type: "E" },
            { text: "보통이다", score: 1, type: "E" },
            { text: "아니다", score: 3, type: "I" },
            { text: "매우 아니다", score: 5, type: "I" }
        ]
    },
    {
        id: 6,
        question: "혼자서 일하는 것을 선호한다",
        category: "EI",
        options: [
            { text: "매우 그렇다", score: 5, type: "I" },
            { text: "그렇다", score: 3, type: "I" },
            { text: "보통이다", score: 1, type: "I" },
            { text: "아니다", score: 3, type: "E" },
            { text: "매우 아니다", score: 5, type: "E" }
        ]
    },
    {
        id: 7,
        question: "파티나 모임에서 주목받는 편이다",
        category: "EI",
        options: [
            { text: "매우 그렇다", score: 5, type: "E" },
            { text: "그렇다", score: 3, type: "E" },
            { text: "보통이다", score: 1, type: "E" },
            { text: "아니다", score: 3, type: "I" },
            { text: "매우 아니다", score: 5, type: "I" }
        ]
    },

    // S vs N (감각 vs 직관)
    {
        id: 8,
        question: "구체적이고 사실적인 정보를 선호한다",
        category: "SN",
        options: [
            { text: "매우 그렇다", score: 5, type: "S" },
            { text: "그렇다", score: 3, type: "S" },
            { text: "보통이다", score: 1, type: "S" },
            { text: "아니다", score: 3, type: "N" },
            { text: "매우 아니다", score: 5, type: "N" }
        ]
    },
    {
        id: 9,
        question: "미래의 가능성에 대해 생각하는 것을 좋아한다",
        category: "SN",
        options: [
            { text: "매우 그렇다", score: 5, type: "N" },
            { text: "그렇다", score: 3, type: "N" },
            { text: "보통이다", score: 1, type: "N" },
            { text: "아니다", score: 3, type: "S" },
            { text: "매우 아니다", score: 5, type: "S" }
        ]
    },
    {
        id: 10,
        question: "실용적이고 현실적인 해결책을 찾는다",
        category: "SN",
        options: [
            { text: "매우 그렇다", score: 5, type: "S" },
            { text: "그렇다", score: 3, type: "S" },
            { text: "보통이다", score: 1, type: "S" },
            { text: "아니다", score: 3, type: "N" },
            { text: "매우 아니다", score: 5, type: "N" }
        ]
    },
    {
        id: 11,
        question: "새로운 아이디어나 개념에 흥미를 느낀다",
        category: "SN",
        options: [
            { text: "매우 그렇다", score: 5, type: "N" },
            { text: "그렇다", score: 3, type: "N" },
            { text: "보통이다", score: 1, type: "N" },
            { text: "아니다", score: 3, type: "S" },
            { text: "매우 아니다", score: 5, type: "S" }
        ]
    },
    {
        id: 12,
        question: "세부사항에 주의를 기울인다",
        category: "SN",
        options: [
            { text: "매우 그렇다", score: 5, type: "S" },
            { text: "그렇다", score: 3, type: "S" },
            { text: "보통이다", score: 1, type: "S" },
            { text: "아니다", score: 3, type: "N" },
            { text: "매우 아니다", score: 5, type: "N" }
        ]
    },
    {
        id: 13,
        question: "상상력이 풍부하다",
        category: "SN",
        options: [
            { text: "매우 그렇다", score: 5, type: "N" },
            { text: "그렇다", score: 3, type: "N" },
            { text: "보통이다", score: 1, type: "N" },
            { text: "아니다", score: 3, type: "S" },
            { text: "매우 아니다", score: 5, type: "S" }
        ]
    },
    {
        id: 14,
        question: "경험을 통해 배우는 것을 선호한다",
        category: "SN",
        options: [
            { text: "매우 그렇다", score: 5, type: "S" },
            { text: "그렇다", score: 3, type: "S" },
            { text: "보통이다", score: 1, type: "S" },
            { text: "아니다", score: 3, type: "N" },
            { text: "매우 아니다", score: 5, type: "N" }
        ]
    },

    // T vs F (사고 vs 감정)
    {
        id: 15,
        question: "논리적이고 객관적으로 판단한다",
        category: "TF",
        options: [
            { text: "매우 그렇다", score: 5, type: "T" },
            { text: "그렇다", score: 3, type: "T" },
            { text: "보통이다", score: 1, type: "T" },
            { text: "아니다", score: 3, type: "F" },
            { text: "매우 아니다", score: 5, type: "F" }
        ]
    },
    {
        id: 16,
        question: "다른 사람의 감정을 고려한다",
        category: "TF",
        options: [
            { text: "매우 그렇다", score: 5, type: "F" },
            { text: "그렇다", score: 3, type: "F" },
            { text: "보통이다", score: 1, type: "F" },
            { text: "아니다", score: 3, type: "T" },
            { text: "매우 아니다", score: 5, type: "T" }
        ]
    },
    {
        id: 17,
        question: "공정함보다는 따뜻함을 중요하게 생각한다",
        category: "TF",
        options: [
            { text: "매우 그렇다", score: 5, type: "F" },
            { text: "그렇다", score: 3, type: "F" },
            { text: "보통이다", score: 1, type: "F" },
            { text: "아니다", score: 3, type: "T" },
            { text: "매우 아니다", score: 5, type: "T" }
        ]
    },
    {
        id: 18,
        question: "원칙과 규칙을 중요하게 생각한다",
        category: "TF",
        options: [
            { text: "매우 그렇다", score: 5, type: "T" },
            { text: "그렇다", score: 3, type: "T" },
            { text: "보통이다", score: 1, type: "T" },
            { text: "아니다", score: 3, type: "F" },
            { text: "매우 아니다", score: 5, type: "F" }
        ]
    },
    {
        id: 19,
        question: "갈등 상황에서 중재자 역할을 한다",
        category: "TF",
        options: [
            { text: "매우 그렇다", score: 5, type: "F" },
            { text: "그렇다", score: 3, type: "F" },
            { text: "보통이다", score: 1, type: "F" },
            { text: "아니다", score: 3, type: "T" },
            { text: "매우 아니다", score: 5, type: "T" }
        ]
    },
    {
        id: 20,
        question: "효율성보다는 조화를 추구한다",
        category: "TF",
        options: [
            { text: "매우 그렇다", score: 5, type: "F" },
            { text: "그렇다", score: 3, type: "F" },
            { text: "보통이다", score: 1, type: "F" },
            { text: "아니다", score: 3, type: "T" },
            { text: "매우 아니다", score: 5, type: "T" }
        ]
    },
    {
        id: 21,
        question: "비판적 사고를 중요하게 생각한다",
        category: "TF",
        options: [
            { text: "매우 그렇다", score: 5, type: "T" },
            { text: "그렇다", score: 3, type: "T" },
            { text: "보통이다", score: 1, type: "T" },
            { text: "아니다", score: 3, type: "F" },
            { text: "매우 아니다", score: 5, type: "F" }
        ]
    },

    // J vs P (판단 vs 인식)
    {
        id: 22,
        question: "계획을 세우고 그대로 실행한다",
        category: "JP",
        options: [
            { text: "매우 그렇다", score: 5, type: "J" },
            { text: "그렇다", score: 3, type: "J" },
            { text: "보통이다", score: 1, type: "J" },
            { text: "아니다", score: 3, type: "P" },
            { text: "매우 아니다", score: 5, type: "P" }
        ]
    },
    {
        id: 23,
        question: "마감일을 잘 지킨다",
        category: "JP",
        options: [
            { text: "매우 그렇다", score: 5, type: "J" },
            { text: "그렇다", score: 3, type: "J" },
            { text: "보통이다", score: 1, type: "J" },
            { text: "아니다", score: 3, type: "P" },
            { text: "매우 아니다", score: 5, type: "P" }
        ]
    },
    {
        id: 24,
        question: "즉흥적인 계획 변경을 좋아한다",
        category: "JP",
        options: [
            { text: "매우 그렇다", score: 5, type: "P" },
            { text: "그렇다", score: 3, type: "P" },
            { text: "보통이다", score: 1, type: "P" },
            { text: "아니다", score: 3, type: "J" },
            { text: "매우 아니다", score: 5, type: "J" }
        ]
    },
    {
        id: 25,
        question: "정리정돈을 잘한다",
        category: "JP",
        options: [
            { text: "매우 그렇다", score: 5, type: "J" },
            { text: "그렇다", score: 3, type: "J" },
            { text: "보통이다", score: 1, type: "J" },
            { text: "아니다", score: 3, type: "P" },
            { text: "매우 아니다", score: 5, type: "P" }
        ]
    },
    {
        id: 26,
        question: "새로운 경험을 추구한다",
        category: "JP",
        options: [
            { text: "매우 그렇다", score: 5, type: "P" },
            { text: "그렇다", score: 3, type: "P" },
            { text: "보통이다", score: 1, type: "P" },
            { text: "아니다", score: 3, type: "J" },
            { text: "매우 아니다", score: 5, type: "J" }
        ]
    },
    {
        id: 27,
        question: "결정을 내리는 것을 좋아한다",
        category: "JP",
        options: [
            { text: "매우 그렇다", score: 5, type: "J" },
            { text: "그렇다", score: 3, type: "J" },
            { text: "보통이다", score: 1, type: "J" },
            { text: "아니다", score: 3, type: "P" },
            { text: "매우 아니다", score: 5, type: "P" }
        ]
    },
    {
        id: 28,
        question: "유연하고 적응력이 좋다",
        category: "JP",
        options: [
            { text: "매우 그렇다", score: 5, type: "P" },
            { text: "그렇다", score: 3, type: "P" },
            { text: "보통이다", score: 1, type: "P" },
            { text: "아니다", score: 3, type: "J" },
            { text: "매우 아니다", score: 5, type: "J" }
        ]
    }
];

// MBTI 설명 데이터
const MBTI_DESCRIPTIONS = {
    'INTJ': {
        type: 'INTJ',
        description: '건축가 - 전략적 사고와 독창성을 가진 혁신가',
        strengths: ['전략적 사고', '독창성', '결단력', '지적 호기심'],
        weaknesses: ['완벽주의', '타인에 대한 낮은 관용', '감정 표현의 어려움'],
        careerSuggestions: ['과학자', '엔지니어', '전략가', '컨설턴트'],
        relationshipAdvice: '깊이 있는 대화와 지적 교류를 중요시하며, 개인 공간을 존중받기를 원합니다.'
    },
    'INTP': {
        type: 'INTP',
        description: '논리술사 - 논리적 분석과 창의적 문제해결을 추구하는 사상가',
        strengths: ['논리적 사고', '창의적 문제해결', '객관성', '지적 탐구'],
        weaknesses: ['실용성 부족', '감정 표현의 어려움', '일상적 업무의 지루함'],
        careerSuggestions: ['연구원', '프로그래머', '철학자', '수학자'],
        relationshipAdvice: '지적 호기심을 자극하는 대화와 개인 시간을 중요시합니다.'
    },
    'ENTJ': {
        type: 'ENTJ',
        description: '통솔자 - 리더십과 전략적 사고를 가진 지도자',
        strengths: ['리더십', '결단력', '효율성', '전략적 사고'],
        weaknesses: ['인내심 부족', '타인의 감정 고려 부족', '완고함'],
        careerSuggestions: ['경영자', '변호사', '정치인', '경영 컨설턴트'],
        relationshipAdvice: '목표 지향적이고 효율적인 관계를 추구하며, 상대방의 성장을 돕습니다.'
    },
    'ENTP': {
        type: 'ENTP',
        description: '논쟁가 - 창의적이고 혁신적인 아이디어를 추구하는 발명가',
        strengths: ['창의성', '적응력', '지적 호기심', '혁신적 사고'],
        weaknesses: ['일상적 업무의 지루함', '감정적 민감성 부족', '집중력 부족'],
        careerSuggestions: ['기업가', '마케터', '정치인', '변호사'],
        relationshipAdvice: '지적 자극과 새로운 경험을 추구하며, 자유로운 관계를 선호합니다.'
    },
    'INFJ': {
        type: 'INFJ',
        description: '옹호자 - 이상주의적이고 공감능력이 뛰어난 조언자',
        strengths: ['공감능력', '직관력', '창의성', '이상주의'],
        weaknesses: ['완벽주의', '비판에 민감함', '자신의 필요 무시'],
        careerSuggestions: ['상담사', '작가', '교사', '심리학자'],
        relationshipAdvice: '깊이 있는 정서적 연결과 의미 있는 관계를 추구합니다.'
    },
    'INFP': {
        type: 'INFP',
        description: '중재자 - 창의적이고 이상주의적인 꿈꾸는 자',
        strengths: ['창의성', '공감능력', '열정', '이상주의'],
        weaknesses: ['현실성 부족', '비판에 민감함', '결정의 어려움'],
        careerSuggestions: ['작가', '예술가', '상담사', '교사'],
        relationshipAdvice: '진정성과 깊이 있는 정서적 연결을 중요시합니다.'
    },
    'ENFJ': {
        type: 'ENFJ',
        description: '선도자 - 공감능력과 리더십을 가진 교육자',
        strengths: ['공감능력', '리더십', '동기부여', '사교성'],
        weaknesses: ['비판에 민감함', '자신의 필요 무시', '완벽주의'],
        careerSuggestions: ['교사', '상담사', '인사 담당자', '비영리단체 활동가'],
        relationshipAdvice: '타인의 성장을 돕고 조화로운 관계를 추구합니다.'
    },
    'ENFP': {
        type: 'ENFP',
        description: '활동가 - 열정적이고 창의적인 자유로운 영혼',
        strengths: ['열정', '창의성', '적응력', '사교성'],
        weaknesses: ['집중력 부족', '일상적 업무의 지루함', '감정적 기복'],
        careerSuggestions: ['기자', '예술가', '상담사', '마케터'],
        relationshipAdvice: '열정과 창의성을 나누고 자유로운 관계를 추구합니다.'
    },
    'ISTJ': {
        type: 'ISTJ',
        description: '현실주의자 - 신뢰할 수 있고 실용적인 현실주의자',
        strengths: ['신뢰성', '실용성', '책임감', '조직력'],
        weaknesses: ['유연성 부족', '감정 표현의 어려움', '변화에 대한 저항'],
        careerSuggestions: ['회계사', '법무관', '군인', '행정직 공무원'],
        relationshipAdvice: '안정적이고 신뢰할 수 있는 관계를 중요시합니다.'
    },
    'ISFJ': {
        type: 'ISFJ',
        description: '수호자 - 헌신적이고 따뜻한 보호자',
        strengths: ['헌신', '공감능력', '실용성', '책임감'],
        weaknesses: ['자신의 필요 무시', '변화에 대한 저항', '비판에 민감함'],
        careerSuggestions: ['간호사', '교사', '사서', '행정직 공무원'],
        relationshipAdvice: '안정적이고 따뜻한 관계를 추구하며, 상대방을 보호하고 돌봅니다.'
    },
    'ESTJ': {
        type: 'ESTJ',
        description: '경영자 - 효율적이고 체계적인 관리자',
        strengths: ['조직력', '결단력', '효율성', '책임감'],
        weaknesses: ['유연성 부족', '감정적 민감성 부족', '완고함'],
        careerSuggestions: ['경영자', '군인', '법무관', '프로젝트 매니저'],
        relationshipAdvice: '명확한 규칙과 안정적인 관계를 추구합니다.'
    },
    'ESFJ': {
        type: 'ESFJ',
        description: '집정관 - 사교적이고 책임감 있는 조화 추구자',
        strengths: ['사교성', '책임감', '공감능력', '조직력'],
        weaknesses: ['비판에 민감함', '변화에 대한 저항', '자신의 필요 무시'],
        careerSuggestions: ['교사', '간호사', '인사 담당자', '이벤트 플래너'],
        relationshipAdvice: '조화로운 관계와 사회적 연결을 중요시합니다.'
    },
    'ISTP': {
        type: 'ISTP',
        description: '만능재주꾼 - 실용적이고 적응력이 뛰어난 문제해결사',
        strengths: ['실용성', '적응력', '문제해결능력', '독립성'],
        weaknesses: ['장기 계획의 어려움', '감정 표현의 어려움', '일상적 업무의 지루함'],
        careerSuggestions: ['기술자', '운동선수', '경찰', '파일럿'],
        relationshipAdvice: '자유로운 관계와 실용적인 문제해결을 추구합니다.'
    },
    'ISFP': {
        type: 'ISFP',
        description: '모험가 - 예술적이고 자유로운 영혼',
        strengths: ['예술성', '공감능력', '적응력', '현실성'],
        weaknesses: ['장기 계획의 어려움', '자신의 필요 무시', '갈등 회피'],
        careerSuggestions: ['예술가', '디자이너', '수의사', '치료사'],
        relationshipAdvice: '자유로운 표현과 따뜻한 정서적 연결을 추구합니다.'
    },
    'ESTP': {
        type: 'ESTP',
        description: '사업가 - 실용적이고 적응력이 뛰어난 행동가',
        strengths: ['실용성', '적응력', '문제해결능력', '사교성'],
        weaknesses: ['장기 계획의 어려움', '일상적 업무의 지루함', '감정적 민감성 부족'],
        careerSuggestions: ['기업가', '영업원', '운동선수', '경찰'],
        relationshipAdvice: '즉흥적이고 재미있는 관계를 추구합니다.'
    },
    'ESFP': {
        type: 'ESFP',
        description: '연예인 - 사교적이고 재미있는 엔터테이너',
        strengths: ['사교성', '적응력', '열정', '현실성'],
        weaknesses: ['장기 계획의 어려움', '집중력 부족', '일상적 업무의 지루함'],
        careerSuggestions: ['연예인', '이벤트 플래너', '영업원', '교사'],
        relationshipAdvice: '즐겁고 활기찬 관계를 추구하며, 상대방을 즐겁게 합니다.'
    }
};

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    populateMBTIOptions();
    checkAuthStatus();
    
    // 로그인되지 않은 사용자에게 자동으로 로그인 모달 표시
    if (!checkAuthStatus()) {
        setTimeout(() => {
            showAuthModal();
        }, 500);
    }
});

// 앱 초기화
function initializeApp() {
    mbtiQuestions = MBTI_QUESTIONS;
    mbtiDescriptions = MBTI_DESCRIPTIONS;
    
    // 등록된 사용자 목록이 없으면 초기화
    if (!localStorage.getItem('registeredUsers')) {
        localStorage.setItem('registeredUsers', JSON.stringify([]));
    }
    
    // 로컬 스토리지에서 사용자 정보 복원
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        
        // 관리자 계정이거나 등록된 사용자인지 확인
        if (currentUser.isAdmin || isRegisteredUser(currentUser.email)) {
            updateUIForLoggedInUser();
        } else {
            // 등록되지 않은 사용자라면 로그아웃 처리
            localStorage.removeItem('currentUser');
            currentUser = null;
            updateUIForLoggedOutUser();
        }
    }
}

// 등록된 사용자인지 확인하는 함수
function isRegisteredUser(email) {
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    return registeredUsers.some(u => u.email === email);
}

// 이벤트 리스너 설정
function setupEventListeners() {
    // 로그인 버튼
    document.getElementById('login-btn').addEventListener('click', showAuthModal);
    
    // 로그아웃 버튼
    document.getElementById('logout-btn').addEventListener('click', logout);
    
    // 모달 닫기
    document.querySelector('.close').addEventListener('click', hideAuthModal);
    
    // 모달 외부 클릭 시 닫기
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('auth-modal');
        if (event.target === modal) {
            hideAuthModal();
        }
    });
}

// MBTI 옵션 채우기
function populateMBTIOptions() {
    const mbtiSelects = ['mbti1', 'mbti2'];
    const mbtiTypes = Object.keys(MBTI_DESCRIPTIONS);
    
    mbtiSelects.forEach(selectId => {
        const select = document.getElementById(selectId);
        if (select) {
            mbtiTypes.forEach(type => {
                const option = document.createElement('option');
                option.value = type;
                option.textContent = type;
                select.appendChild(option);
            });
        }
    });
}

// 인증 상태 확인
function checkAuthStatus() {
    if (currentUser) {
        updateUIForLoggedInUser();
        return true;
    }
    return false;
}

// UI 업데이트 (로그인된 사용자용)
function updateUIForLoggedInUser() {
    document.getElementById('login-btn').style.display = 'none';
    document.getElementById('logout-btn').style.display = 'inline-block';
    document.getElementById('profile-link').style.display = 'inline-block';
    
    // 관리자만 관리자 메뉴와 섹션 표시
    if (currentUser && currentUser.isAdmin) {
        document.getElementById('admin-link').style.display = 'inline-block';
        document.getElementById('admin').style.display = 'block';
        console.log('관리자 메뉴 표시됨'); // 디버깅용
    } else {
        document.getElementById('admin-link').style.display = 'none';
        document.getElementById('admin').style.display = 'none';
        console.log('일반 사용자 - 관리자 메뉴 숨김'); // 디버깅용
    }
    
    // 프로필 정보 업데이트
    updateProfileDisplay();
}

// UI 업데이트 (로그아웃된 사용자용)
function updateUIForLoggedOutUser() {
    document.getElementById('login-btn').style.display = 'inline-block';
    document.getElementById('logout-btn').style.display = 'none';
    document.getElementById('profile-link').style.display = 'none';
    document.getElementById('admin-link').style.display = 'none';
    document.getElementById('admin').style.display = 'none';
}

// 인증 모달 표시
function showAuthModal() {
    document.getElementById('auth-modal').style.display = 'block';
}

// 인증 모달 숨기기
function hideAuthModal() {
    document.getElementById('auth-modal').style.display = 'none';
}

// 탭 전환
function showTab(tabName) {
    // 모든 탭 버튼 비활성화
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // 모든 폼 숨기기
    document.querySelectorAll('.auth-form').forEach(form => {
        form.style.display = 'none';
    });
    
    // 선택된 탭 활성화
    event.target.classList.add('active');
    
    // 선택된 폼 표시
    document.getElementById(tabName + '-form').style.display = 'block';
}

// 로그인 처리
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    console.log('로그인 시도:', email, password); // 디버깅용
    
    if (!email || !password) {
        alert('이메일과 비밀번호를 모두 입력해주세요.');
        return;
    }
    
    // 로컬 스토리지에서 등록된 사용자 목록 확인
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    
    // 관리자 계정 확인 (하드코딩된 관리자 계정)
    if (email === 'whghgus@gmail.com' && password === 'whghgus1004') {
        currentUser = {
            name: '관리자',
            email: email,
            isAdmin: true,
            createdAt: new Date().toLocaleDateString()
        };
        
        console.log('관리자 계정 로그인 성공'); // 디버깅용
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUIForLoggedInUser();
        hideAuthModal();
        
        // 폼 초기화
        document.getElementById('login-email').value = '';
        document.getElementById('login-password').value = '';
        
        alert('관리자로 로그인되었습니다!');
        return;
    }
    
    // 일반 사용자 계정 확인
    const user = registeredUsers.find(u => u.email === email);
    
    if (!user) {
        alert('등록되지 않은 이메일입니다. 회원가입을 먼저 해주세요.');
        return;
    }
    
    if (user.password !== password) {
        alert('비밀번호가 틀렸습니다. 다시 확인해주세요.');
        return;
    }
    
    // 로그인 성공
    currentUser = {
        name: user.name,
        email: user.email,
        isAdmin: false,
        createdAt: user.createdAt,
        mbti: user.mbti || null
    };
    
    console.log('일반 사용자 로그인 성공:', currentUser); // 디버깅용
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateUIForLoggedInUser();
    hideAuthModal();
    
    // 폼 초기화
    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';
    
    alert('로그인되었습니다!');
}

// 회원가입 처리
function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    
    if (!name || !email || !password) {
        alert('모든 필드를 입력해주세요.');
        return;
    }
    
    // 이메일 중복 확인
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const existingUser = registeredUsers.find(u => u.email === email);
    
    if (existingUser) {
        alert('이미 등록된 이메일입니다. 다른 이메일을 사용해주세요.');
        return;
    }
    
    // 관리자 계정과 중복 확인
    if (email === 'whghgus@gmail.com') {
        alert('관리자 계정과 동일한 이메일은 사용할 수 없습니다.');
        return;
    }
    
    // 새 사용자 정보 생성
    const newUser = {
        name: name,
        email: email,
        password: password,
        createdAt: new Date().toLocaleDateString(),
        mbti: null
    };
    
    // 등록된 사용자 목록에 추가
    registeredUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    
    // 현재 사용자로 설정
    currentUser = {
        name: newUser.name,
        email: newUser.email,
        isAdmin: false,
        createdAt: newUser.createdAt,
        mbti: null
    };
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateUIForLoggedInUser();
    hideAuthModal();
    
    // 폼 초기화
    document.getElementById('register-name').value = '';
    document.getElementById('register-email').value = '';
    document.getElementById('register-password').value = '';
    
    alert('회원가입이 완료되었습니다!');
}

// 로그아웃
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUIForLoggedOutUser();
    alert('로그아웃되었습니다.');
    
    // 로그아웃 후 로그인 모달 표시
    setTimeout(() => {
        showAuthModal();
    }, 100);
}

// 섹션으로 스크롤
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

// 프로필 표시 업데이트
function updateProfileDisplay() {
    if (currentUser) {
        const profileName = document.getElementById('profile-name');
        const profileEmail = document.getElementById('profile-email');
        const profileMbti = document.getElementById('profile-mbti');
        const profileCreated = document.getElementById('profile-created');
        
        if (profileName) profileName.textContent = currentUser.name;
        if (profileEmail) profileEmail.textContent = currentUser.email;
        if (profileMbti) profileMbti.textContent = currentUser.mbti || '검사하지 않음';
        if (profileCreated) profileCreated.textContent = currentUser.createdAt;
    }
}

// 프로필 편집
function editProfile() {
    if (!currentUser) {
        alert('로그인이 필요합니다.');
        return;
    }
    
    const newName = prompt('새로운 이름을 입력하세요:', currentUser.name);
    if (newName && newName.trim() !== '') {
        currentUser.name = newName.trim();
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateProfileDisplay();
        alert('프로필이 수정되었습니다!');
    }
}

// 계정 삭제
function deleteAccount() {
    if (confirm('정말로 계정을 삭제하시겠습니까?')) {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('testResults');
        localStorage.removeItem('compatibilityRecords');
        currentUser = null;
        updateUIForLoggedOutUser();
        alert('계정이 삭제되었습니다.');
    }
}

// MBTI 검사 시작
function startTest() {
    if (!currentUser) {
        alert('로그인이 필요합니다. 먼저 로그인해주세요.');
        showAuthModal();
        return;
    }
    
    currentQuestionIndex = 0;
    userAnswers = {};
    
    // 질문 랜덤화
    shuffleQuestions();
    
    document.getElementById('test-intro').style.display = 'none';
    document.getElementById('test-questions').style.display = 'block';
    
    showQuestion();
}

// 질문 랜덤화 함수
function shuffleQuestions() {
    // 각 카테고리별로 질문을 섞어서 랜덤화
    const categories = ['EI', 'SN', 'TF', 'JP'];
    const shuffledQuestions = [];
    
    categories.forEach(category => {
        const categoryQuestions = mbtiQuestions.filter(q => q.category === category);
        // Fisher-Yates 셔플 알고리즘
        for (let i = categoryQuestions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [categoryQuestions[i], categoryQuestions[j]] = [categoryQuestions[j], categoryQuestions[i]];
        }
        shuffledQuestions.push(...categoryQuestions);
    });
    
    mbtiQuestions = shuffledQuestions;
}

// 질문 표시
function showQuestion() {
    const question = mbtiQuestions[currentQuestionIndex];
    
    document.getElementById('question-text').textContent = question.question;
    
    // 옵션 버튼 생성
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option.text;
        button.onclick = () => selectOption(index);
        optionsContainer.appendChild(button);
    });
    
    // 이전 답변 선택 상태 복원
    if (userAnswers[currentQuestionIndex] !== undefined) {
        const allButtons = document.querySelectorAll('.option-btn');
        allButtons.forEach((btn, index) => {
            if (index === userAnswers[currentQuestionIndex]) {
                btn.classList.add('selected');
            }
        });
    }
    
    // 진행률 업데이트
    const progress = ((currentQuestionIndex + 1) / mbtiQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('progress-text').textContent = `질문 ${currentQuestionIndex + 1} / ${mbtiQuestions.length} (${Math.round(progress)}%)`;
    
    // 네비게이션 버튼 상태 업데이트
    document.getElementById('prev-btn').disabled = currentQuestionIndex === 0;
    
    // 마지막 질문에서는 "다음" 버튼을 "결과 보기"로 변경
    const nextBtn = document.getElementById('next-btn');
    if (currentQuestionIndex === mbtiQuestions.length - 1) {
        nextBtn.textContent = '결과 보기';
        nextBtn.onclick = showResult;
    } else {
        nextBtn.textContent = '다음';
        nextBtn.onclick = nextQuestion;
    }
}

// 옵션 선택
function selectOption(optionIndex) {
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // 모든 옵션 버튼에서 선택 상태 제거
    const allButtons = document.querySelectorAll('.option-btn');
    allButtons.forEach(btn => btn.classList.remove('selected'));
    
    // 선택된 버튼에 선택 상태 추가
    allButtons[optionIndex].classList.add('selected');
}

// 이전 질문
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
    }
}

// 다음 질문
function nextQuestion() {
    if (currentQuestionIndex < mbtiQuestions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    }
}

// MBTI 계산
function calculateMBTI() {
    let eScore = 0, iScore = 0;
    let sScore = 0, nScore = 0;
    let tScore = 0, fScore = 0;
    let jScore = 0, pScore = 0;
    
    Object.keys(userAnswers).forEach(questionIndex => {
        const question = mbtiQuestions[parseInt(questionIndex)];
        const answerIndex = userAnswers[questionIndex];
        const selectedOption = question.options[answerIndex];
        
        if (question.category === 'EI') {
            if (selectedOption.type === 'E') {
                eScore += selectedOption.score;
            } else {
                iScore += selectedOption.score;
            }
        } else if (question.category === 'SN') {
            if (selectedOption.type === 'S') {
                sScore += selectedOption.score;
            } else {
                nScore += selectedOption.score;
            }
        } else if (question.category === 'TF') {
            if (selectedOption.type === 'T') {
                tScore += selectedOption.score;
            } else {
                fScore += selectedOption.score;
            }
        } else if (question.category === 'JP') {
            if (selectedOption.type === 'J') {
                jScore += selectedOption.score;
            } else {
                pScore += selectedOption.score;
            }
        }
    });
    
    const mbtiType = 
        (eScore >= iScore ? 'E' : 'I') +
        (sScore >= nScore ? 'S' : 'N') +
        (tScore >= fScore ? 'T' : 'F') +
        (jScore >= pScore ? 'J' : 'P');
    
    return mbtiType;
}

// 결과 표시
function showResult() {
    const mbtiType = calculateMBTI();
    const mbtiInfo = mbtiDescriptions[mbtiType];
    
    document.getElementById('test-questions').style.display = 'none';
    document.getElementById('test-result').style.display = 'block';
    
    document.getElementById('result-mbti').textContent = mbtiType;
    document.getElementById('result-description').textContent = mbtiInfo.description;
    
    // 강점과 약점 표시
    const strengthsList = document.getElementById('result-strengths');
    const weaknessesList = document.getElementById('result-weaknesses');
    const careerList = document.getElementById('result-career');
    const relationshipAdvice = document.getElementById('result-relationship');
    
    strengthsList.innerHTML = mbtiInfo.strengths.map(s => `<li>${s}</li>`).join('');
    weaknessesList.innerHTML = mbtiInfo.weaknesses.map(w => `<li>${w}</li>`).join('');
    careerList.innerHTML = mbtiInfo.careerSuggestions.map(c => `<li>${c}</li>`).join('');
    relationshipAdvice.textContent = mbtiInfo.relationshipAdvice;
    
    // 결과 저장
    if (currentUser) {
        currentUser.mbti = mbtiType;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // 검사 결과 저장
        const testResults = JSON.parse(localStorage.getItem('testResults') || '[]');
        testResults.push({
            userId: currentUser.email,
            userName: currentUser.name,
            mbtiType: mbtiType,
            testDate: new Date().toLocaleDateString(),
            answers: userAnswers
        });
        localStorage.setItem('testResults', JSON.stringify(testResults));
    }
}

// 결과 저장
function saveResult() {
    alert('결과가 저장되었습니다!');
}

// 결과 공유
function shareResult() {
    if (!currentUser) {
        alert('로그인이 필요합니다.');
        return;
    }

    const mbtiType = calculateMBTI();
    const mbtiInfo = mbtiDescriptions[mbtiType];

    const shareText = `🎯 내 MBTI 결과: ${mbtiType}\n\n` +
                     `📝 ${mbtiInfo.description}\n\n` +
                     `💪 주요 강점:\n${mbtiInfo.strengths.map(s => `• ${s}`).join('\n')}\n\n` +
                     `🔗 MBTI 검사 사이트에서 나도 검사해보세요!`;

    if (navigator.share) {
        navigator.share({
            title: '내 MBTI 검사 결과',
            text: shareText,
            url: window.location.href
        });
    } else {
        // 클립보드에 복사
        navigator.clipboard.writeText(shareText).then(() => {
            alert('MBTI 결과가 클립보드에 복사되었습니다!');
        }).catch(err => {
            console.error('클립보드 복사 실패:', err);
            alert('MBTI 결과 복사에 실패했습니다.');
        });
    }
}

// 다시 검사하기
function retakeTest() {
    currentQuestionIndex = 0;
    userAnswers = {};
    
    document.getElementById('test-result').style.display = 'none';
    document.getElementById('test-intro').style.display = 'block';
}

// 궁합 확인
function checkNameCompatibility(event) {
    event.preventDefault();
    
    if (!currentUser) {
        alert('로그인이 필요합니다. 먼저 로그인해주세요.');
        showAuthModal();
        return;
    }
    
    const name1 = document.getElementById('name1').value;
    const mbti1 = document.getElementById('mbti1').value;
    const name2 = document.getElementById('name2').value;
    const mbti2 = document.getElementById('mbti2').value;
    
    if (!name1 || !mbti1 || !name2 || !mbti2) {
        alert('모든 정보를 입력해주세요.');
        return;
    }
    
    // 궁합 점수 계산 (간단한 알고리즘)
    const compatibilityScore = calculateCompatibilityScore(mbti1, mbti2);
    
    // 궁합 결과 표시
    showCompatibilityResult(name1, mbti1, name2, mbti2, compatibilityScore);
    
    // 궁합 기록 저장
    if (currentUser) {
        saveCompatibilityRecord(name1, mbti1, name2, mbti2, compatibilityScore);
    }
}

// 궁합 점수 계산
function calculateCompatibilityScore(mbti1, mbti2) {
    // 간단한 궁합 알고리즘 (실제로는 더 복잡한 로직 사용)
    let score = 50; // 기본 점수
    
    // MBTI 유형별 호환성 점수
    const compatibilityMatrix = {
        'INTJ': { 'ENFP': 85, 'ENTP': 80, 'INFJ': 75, 'INFP': 70 },
        'INTP': { 'ENFJ': 80, 'ENTJ': 75, 'INFJ': 70, 'ENFP': 65 },
        'ENTJ': { 'INFP': 85, 'ISFP': 80, 'INTP': 75, 'INFJ': 70 },
        'ENTP': { 'INFJ': 85, 'ISFJ': 80, 'INTJ': 80, 'INFP': 75 },
        'INFJ': { 'ENTP': 85, 'ENFP': 80, 'INTP': 75, 'ENTJ': 70 },
        'INFP': { 'ENTJ': 85, 'ESTJ': 80, 'INTJ': 75, 'ENTP': 75 },
        'ISFJ': { 'ENTP': 80, 'ENFP': 75, 'INTP': 70, 'ENFJ': 70 },
        'ISFP': { 'ENTJ': 80, 'ESTJ': 75, 'INTJ': 70, 'ENTP': 65 },
        'ENFJ': { 'INTP': 80, 'ISTP': 75, 'INFP': 70, 'ISFJ': 70 },
        'ENFP': { 'INTJ': 85, 'ISTJ': 80, 'INFP': 75, 'INFJ': 80 },
        'ESTJ': { 'INFP': 80, 'ISFP': 75, 'INFJ': 70, 'INTP': 65 },
        'ESTP': { 'INFJ': 80, 'INFP': 75, 'INTJ': 70, 'INTP': 65 },
        'ISTJ': { 'ENFP': 80, 'ENFJ': 75, 'INFP': 70, 'ENFP': 75 },
        'ISTP': { 'ENFJ': 75, 'ENFP': 70, 'INFJ': 65, 'ENFJ': 70 },
        'ESFJ': { 'INTP': 75, 'ISTP': 70, 'INFP': 65, 'INFJ': 60 },
        'ESFP': { 'INTJ': 70, 'INTP': 65, 'INFJ': 60, 'INFP': 55 }
    };
    
    if (compatibilityMatrix[mbti1] && compatibilityMatrix[mbti1][mbti2]) {
        score = compatibilityMatrix[mbti1][mbti2];
    } else if (compatibilityMatrix[mbti2] && compatibilityMatrix[mbti2][mbti1]) {
        score = compatibilityMatrix[mbti2][mbti1];
    }
    
    // 같은 MBTI 유형이면 높은 점수
    if (mbti1 === mbti2) {
        score = Math.min(100, score + 10);
    }
    
    return Math.min(100, Math.max(0, score));
}

// 궁합 결과 표시
function showCompatibilityResult(name1, mbti1, name2, mbti2, score) {
    const resultDiv = document.getElementById('compatibility-result');
    if (!resultDiv) {
        console.error('compatibility-result를 찾을 수 없습니다.');
        return;
    }
    
    resultDiv.style.display = 'block';
    
    let compatibilityLevel = '';
    let description = '';
    
    if (score >= 80) {
        compatibilityLevel = '완벽한 궁합! 💕';
        description = '두 사람은 매우 잘 맞는 조합입니다. 서로를 이해하고 보완하는 관계가 될 것입니다.';
    } else if (score >= 60) {
        compatibilityLevel = '좋은 궁합 😊';
        description = '두 사람은 꽤 잘 맞는 편입니다. 서로 노력하면 더 좋은 관계가 될 수 있습니다.';
    } else if (score >= 40) {
        compatibilityLevel = '보통 궁합 😐';
        description = '두 사람은 보통 수준의 궁합입니다. 서로의 차이점을 이해하고 존중하는 것이 중요합니다.';
    } else {
        compatibilityLevel = '도전적인 궁합 😅';
        description = '두 사람은 서로 다른 성향을 가지고 있습니다. 하지만 차이점을 보완점으로 활용할 수 있습니다.';
    }
    
    resultDiv.innerHTML = `
        <h3>${compatibilityLevel}</h3>
        <div class="compatibility-score">
            <span class="score-number">${score}점</span>
        </div>
        <div class="compatibility-details">
            <div class="person-info">
                <h4>${name1} (${mbti1})</h4>
            </div>
            <div class="person-info">
                <h4>${name2} (${mbti2})</h4>
            </div>
        </div>
        <p class="compatibility-description">${description}</p>
        <button class="share-btn" onclick="shareCompatibilityResult('${name1}', '${mbti1}', '${name2}', '${mbti2}', ${score})">결과 공유</button>
    `;
}

// 궁합 기록 저장
function saveCompatibilityRecord(name1, mbti1, name2, mbti2, score) {
    const compatibilityRecords = JSON.parse(localStorage.getItem('compatibilityRecords') || '[]');
    compatibilityRecords.push({
        userId: currentUser.email,
        userName: currentUser.name,
        name1: name1,
        mbti1: mbti1,
        name2: name2,
        mbti2: mbti2,
        score: score,
        date: new Date().toLocaleDateString()
    });
    localStorage.setItem('compatibilityRecords', JSON.stringify(compatibilityRecords));
}

// 궁합 결과 공유
function shareCompatibilityResult(name1, mbti1, name2, mbti2, score) {
    const shareText = `💕 ${name1}(${mbti1})와 ${name2}(${mbti2})의 궁합: ${score}점\n\n` +
                     `🔗 MBTI 궁합 검사 사이트에서 나도 확인해보세요!`;

    if (navigator.share) {
        navigator.share({
            title: 'MBTI 궁합 결과',
            text: shareText,
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(shareText).then(() => {
            alert('궁합 결과가 클립보드에 복사되었습니다!');
        }).catch(err => {
            console.error('클립보드 복사 실패:', err);
            alert('궁합 결과 복사에 실패했습니다.');
        });
    }
}

// 관리자 탭 전환
function showAdminTab(tabName) {
    // 모든 탭 버튼 비활성화
    document.querySelectorAll('.admin-tab').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // 모든 탭 내용 숨기기
    document.querySelectorAll('.admin-content').forEach(content => {
        content.style.display = 'none';
    });
    
    // 선택된 탭 활성화
    event.target.classList.add('active');
    
    // 선택된 탭 내용 표시
    document.getElementById('admin-' + tabName).style.display = 'block';
    
    // 탭별 데이터 로드
    if (tabName === 'users') {
        loadUsersData();
    } else if (tabName === 'tests') {
        loadTestsData();
    } else if (tabName === 'compatibility') {
        loadCompatibilityData();
    }
}

// 사용자 데이터 로드
function loadUsersData() {
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const usersTable = document.getElementById('users-table-body');
    
    usersTable.innerHTML = '';
    
    registeredUsers.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.createdAt}</td>
            <td>${user.mbti || '검사하지 않음'}</td>
        `;
        usersTable.appendChild(row);
    });
}

// 검사 결과 데이터 로드
function loadTestsData() {
    const testResults = JSON.parse(localStorage.getItem('testResults') || '[]');
    const testsTable = document.getElementById('tests-table-body');
    
    if (!testsTable) {
        console.error('tests-table-body를 찾을 수 없습니다.');
        return;
    }
    
    testsTable.innerHTML = '';
    
    testResults.forEach(result => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${result.userName}</td>
            <td>${result.userId}</td>
            <td>${result.mbtiType}</td>
            <td>${result.testDate}</td>
        `;
        testsTable.appendChild(row);
    });
    
    // 통계 카드 업데이트
    const totalTests = document.getElementById('total-tests');
    const mostCommonMbti = document.getElementById('most-common-mbti');
    
    if (totalTests) totalTests.textContent = testResults.length;
    
    if (mostCommonMbti && testResults.length > 0) {
        const mbtiCounts = {};
        testResults.forEach(result => {
            mbtiCounts[result.mbtiType] = (mbtiCounts[result.mbtiType] || 0) + 1;
        });
        
        const maxCount = Math.max(...Object.values(mbtiCounts));
        const mostCommon = Object.keys(mbtiCounts).find(key => mbtiCounts[key] === maxCount);
        mostCommonMbti.textContent = mostCommon || '-';
    }
    
    // MBTI 통계 표시
    displayMBTIStats(testResults);
}

// MBTI 통계 표시
function displayMBTIStats(testResults) {
    const statsContainer = document.getElementById('mbti-stats');
    
    if (!statsContainer) {
        console.error('mbti-stats를 찾을 수 없습니다.');
        return;
    }
    
    if (testResults.length === 0) {
        statsContainer.innerHTML = '<p>아직 검사 결과가 없습니다.</p>';
        return;
    }
    
    // MBTI별 개수 계산
    const mbtiCounts = {};
    testResults.forEach(result => {
        mbtiCounts[result.mbtiType] = (mbtiCounts[result.mbtiType] || 0) + 1;
    });
    
    // 통계 HTML 생성
    let statsHTML = '<h4>MBTI 분포</h4>';
    statsHTML += '<div class="mbti-chart">';
    
    // MBTI 유형별로 정렬
    const sortedMBTIs = Object.keys(mbtiCounts).sort();
    
    sortedMBTIs.forEach(mbtiType => {
        const count = mbtiCounts[mbtiType];
        const percentage = ((count / testResults.length) * 100).toFixed(1);
        
        statsHTML += `
            <div class="mbti-bar">
                <span class="mbti-type">${mbtiType}</span>
                <div class="bar-container">
                    <div class="bar" style="width: ${percentage}%"></div>
                </div>
                <span class="count">${count}명 (${percentage}%)</span>
            </div>
        `;
    });
    
    statsHTML += '</div>';
    statsContainer.innerHTML = statsHTML;
}

// 궁합 데이터 로드
function loadCompatibilityData() {
    const compatibilityRecords = JSON.parse(localStorage.getItem('compatibilityRecords') || '[]');
    const compatibilityTable = document.getElementById('compatibility-table-body');
    
    compatibilityTable.innerHTML = '';
    
    compatibilityRecords.forEach(record => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${record.userName}</td>
            <td>${record.userId}</td>
            <td>${record.name1} (${record.mbti1})</td>
            <td>${record.name2} (${record.mbti2})</td>
            <td>${record.score}점</td>
            <td>${record.date}</td>
        `;
        compatibilityTable.appendChild(row);
    });
}
