/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserType = 'jian' | 'soan' | 'mom';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
  category: string;
  user: 'jian' | 'soan'; // Todo lists are either for Jian or Soan
}

export interface FamilyNotification {
  id: string;
  sender: UserType;
  receiver: 'jian' | 'soan' | 'mom' | 'all';
  type: 'todo_added' | 'todo_completed' | 'schedule_added' | 'chat_answered';
  title: string;
  message: string;
  createdAt: string;
  readBy: string[]; // List of user IDs who read it
}

export interface Schedule {
  id: string;
  name: string;        // Hagwon name, e.g. "영어 수학 학원"
  time: string;        // Time, e.g. "14:30 ~ 16:00"
  user: 'jian' | 'soan'; // Beneficiary child
  location?: string;   // e.g., "지상 아파트 상가 3층"
  emoji: string;       // Cute emoji represent style
}

export interface CharacterConfig {
  id: UserType;
  name: string;
  displayName: string;
  description: string;
  primaryColor: string; // Tailwind class partial e.g. 'pink'
  accentColor: string;
  bannerGradient: string;
  emoji: string;
  role: string;
  imagePath: string; // Profile picture reference
}

export const CHARACTERS: Record<UserType, CharacterConfig> = {
  jian: {
    id: 'jian',
    name: '지안',
    displayName: '지안이',
    description: '안경을 쓴 멋지고 똑똑한 지안이의 방!',
    primaryColor: 'emerald',
    accentColor: 'indigo',
    bannerGradient: 'from-amber-200 via-emerald-100 to-indigo-100',
    emoji: '👓✨',
    role: '안경 낀 똑똑이 지안이',
    imagePath: '/src/assets/images/jian_girl_1780638612853.png',
  },
  soan: {
    id: 'soan',
    name: '소안',
    displayName: '소안이',
    description: '사랑스러운 흰색 아기 고양이 미미 인형과 함께해요!',
    primaryColor: 'rose',
    accentColor: 'purple',
    bannerGradient: 'from-pink-200 via-rose-100 to-purple-100',
    emoji: '🐱🎀',
    role: '귀염둥이 소안이',
    imagePath: '/src/assets/images/mimi_cat_1780638595789.png',
  },
  mom: {
    id: 'mom',
    name: '엄마',
    displayName: '엄마 대장',
    description: '지안이와 소안이의 스케줄과 할 일을 반짝반짝 요술봉처럼 부리는 엄마 모드!',
    primaryColor: 'purple',
    accentColor: 'rose',
    bannerGradient: 'from-fuchsia-200 via-violet-100 to-rose-200',
    emoji: '👩‍👦‍👧❤️',
    role: '사랑의 마법사 엄마',
    imagePath: '/src/assets/images/mom_portrait_1780640427099.png',
  }
};

export const CATEGORIES = [
  { value: 'all', label: '전체보기', emoji: '🌈' },
  { value: 'study', label: '공부하기', emoji: '📚' },
  { value: 'play', label: '신나게 놀기', emoji: '🎨' },
  { value: 'help', label: '스스로 하기', emoji: '🧹' },
  { value: 'health', label: '튼튼 건강', emoji: '🥦' },
  { value: 'etc', label: '따로 적기', emoji: '✏️' },
];

export const DEFAULT_TODOS: Todo[] = [
  // Jian's todos
  {
    id: 'd1',
    text: '수학 문제집 2장 풀기 ✍️',
    completed: false,
    createdAt: new Date().toISOString(),
    category: 'study',
    user: 'jian',
  },
  {
    id: 'd2',
    text: '책 30분 동안 소리 내서 읽기 📖',
    completed: true,
    createdAt: new Date().toISOString(),
    category: 'study',
    user: 'jian',
  },
  {
    id: 'd3',
    text: '방 장난감 제자리에 정리하기 🧹',
    completed: false,
    createdAt: new Date().toISOString(),
    category: 'help',
    user: 'jian',
  },
  {
    id: 'd4',
    text: '태권도 다녀와서 깨끗이 손발 씻기 🥋',
    completed: false,
    createdAt: new Date().toISOString(),
    category: 'health',
    user: 'jian',
  },
  // Soan's todos
  {
    id: 'd5',
    text: '미미 인형 침대에 예쁘게 눕혀주기 🐱',
    completed: false,
    createdAt: new Date().toISOString(),
    category: 'help',
    user: 'soan',
  },
  {
    id: 'd6',
    text: '색연필로 스케치북에 무지개 그리기 🎨',
    completed: true,
    createdAt: new Date().toISOString(),
    category: 'play',
    user: 'soan',
  },
  {
    id: 'd7',
    text: '치카치카 3분 양치질 혼자서 해보기 🪥',
    completed: false,
    createdAt: new Date().toISOString(),
    category: 'health',
    user: 'soan',
  },
  {
    id: 'd8',
    text: '엄마 안아주고 볼에 뽀뽀하기 💕',
    completed: false,
    createdAt: new Date().toISOString(),
    category: 'help',
    user: 'soan',
  },
];

export const DEFAULT_SCHEDULES: Schedule[] = [
  {
    id: 's1',
    name: '튼튼 스마트 잉글리쉬 🔠',
    time: '오후 02:00 ~ 03:00',
    user: 'jian',
    location: '지상 상가 2층 해피영어교실',
    emoji: '🇬🇧'
  },
  {
    id: 's2',
    name: '으라차차 국가대표 태권도 🥋',
    time: '오후 04:30 ~ 05:30',
    user: 'jian',
    location: '해피빌딩 4층 태권도관',
    emoji: '🥋'
  },
  {
    id: 's3',
    name: '딩동댕 요정 피아노 레슨 🎹',
    time: '오후 01:10 ~ 02:00',
    user: 'soan',
    location: '꿈나무 피아노 학원 3층',
    emoji: '🎵'
  },
  {
    id: 's4',
    name: '알록달록 창의 미술 공방 🎨',
    time: '오후 03:30 ~ 04:30',
    user: 'soan',
    location: '상가 1층 미술 교실',
    emoji: '👩‍🎨'
  }
];

export function parseTimeToMinutes(timeStr: string): number {
  // Extract the first time part, e.g., "오후 02:00 ~ 03:00" -> "오후 02:00"
  const firstPart = timeStr.trim().split('~')[0].trim();
  
  let isPM = false;
  let timeOnly = firstPart;
  
  if (firstPart.includes('오후')) {
    isPM = true;
    timeOnly = firstPart.replace('오후', '').trim();
  } else if (firstPart.includes('오전')) {
    isPM = false;
    timeOnly = firstPart.replace('오전', '').trim();
  } else if (firstPart.includes('PM') || firstPart.includes('pm')) {
    isPM = true;
    timeOnly = firstPart.replace(/pm/i, '').trim();
  } else if (firstPart.includes('AM') || firstPart.includes('am')) {
    isPM = false;
    timeOnly = firstPart.replace(/am/i, '').trim();
  }
  
  const timeMatch = timeOnly.match(/(\d+):(\d+)/);
  if (!timeMatch) return 9999; // Send unparseable to bottom
  
  let hours = parseInt(timeMatch[1], 10);
  const minutes = parseInt(timeMatch[2], 10);
  
  if (isPM && hours < 12) {
    hours += 12;
  } else if (!isPM && hours === 12) {
    hours = 0;
  }
  
  return hours * 60 + minutes;
}

