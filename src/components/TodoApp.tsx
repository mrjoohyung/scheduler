/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UserType, 
  Todo, 
  Schedule,
  FamilyNotification,
  parseTimeToMinutes,
  CHARACTERS, 
  CATEGORIES, 
  DEFAULT_TODOS, 
  DEFAULT_SCHEDULES 
} from '../types';
import { 
  Plus, 
  Trash2, 
  ChevronRight, 
  RotateCcw, 
  Award, 
  Sparkles, 
  Home, 
  MessageCircle, 
  CheckCircle2, 
  Circle,
  Clock,
  Heart,
  Smile,
  MapPin,
  Calendar,
  Lock,
  PlusCircle,
  TrendingUp,
  UserCheck,
  Bell,
  BellRing
} from 'lucide-react';

const JIAN_ASSET_URL = new URL('../assets/images/jian_girl_1780638612853.png', import.meta.url).href;
const SOAN_ASSET_URL = new URL('../assets/images/mimi_cat_1780638595789.png', import.meta.url).href;
const MOM_ASSET_URL = new URL('../assets/images/mom_portrait_1780640427099.png', import.meta.url).href;

const getCharacterImagePath = (id: UserType): string => {
  if (id === 'jian') return JIAN_ASSET_URL;
  if (id === 'soan') return SOAN_ASSET_URL;
  if (id === 'mom') return MOM_ASSET_URL;
  return '';
};

interface TodoAppProps {
  userId: UserType;
  onGoHome: () => void;
}

// Conversation starters / Dynamic questions for kids
const QUESTIONS: Record<'jian' | 'soan' | 'mom', { text: string; emoji: string }[]> = {
  jian: [
    { text: "오늘 공부한 수학 문제나 책 이야기 중에 똑똑해지는 기분이 들었던 건 무엇이었어? 📚", emoji: "🧠" },
    { text: "지안이는 자라서 나중에 어떤 멋진 꿈을 이루고 싶어? 어떤 일을 할 때 가장 신나? 🚀", emoji: "🌟" },
    { text: "방 정리는 구석구석 깨끗이 스스로 끝냈어? 완수하면 엄청 기분이 좋아질 거야! 🧹", emoji: "✨" },
    { text: "안경에 먼지가 묻으면 흐릴 수 있으니, 안경을 반짝반짝 닦고 시작해 볼까? 😎", emoji: "👓" },
    { text: "오늘 친구들과 한 얘기나 학습 내용 중에 가장 신기하고 재미있었던 건 뭐야? 🗣️", emoji: "😆" },
    { text: "조금 풀기 힘들거나 헷갈리는 학원 숙제가 있었어? 엄마와 대장 토끼가 항상 도울게! 🤝", emoji: "💡" }
  ],
  soan: [
    { text: "소안아! 오늘 분홍 솜털 고양이 미미 인형을 꼭 안아주고 사랑한다고 몇 번 속삭였어? 🐱", emoji: "💖" },
    { text: "소안이가 오늘 가장 먼저 한 알록달록 무지개 놀이는 무엇이었나요? 🌈", emoji: "🎨" },
    { text: "미미가 이따 밤에 꿈속 나라로 데려다줄 거래요! 오늘 밤 꿈에 어디로 모험을 가고 싶어? 🌙", emoji: "🏰" },
    { text: "스스로 치카치카 뽀득뽀득 양치질 소리 내서 재미있게 닦은 모습, 미미한테 보여줄래? 🪥", emoji: "🦷" },
    { text: "오늘 엄마 얼굴을 바라보면서 가장 해맑게 방긋이 웃었던 기억은 언제인가요? 💕", emoji: "🥰" },
    { text: "미미에게만 살짝 귀띔해주고 싶은 소안이의 마법 같은 비밀 이야기는 무엇인가요? 🧚", emoji: "🤫" }
  ],
  mom: [
    { text: "오늘도 지안이와 소안이를 위해 아침부터 고생 많으셨어요! 차 한잔의 짧은 여유를 가져보세요 ☕", emoji: "🌹" },
    { text: "아이들의 자율성과 성취감을 위해 칭찬 스티커와 따뜻한 포옹 한 조각을 선물해 줄까요? 🤗", emoji: "🎈" }
  ]
};

interface JournalEntry {
  id: string;
  question: string;
  answer: string;
  time: string;
  user: UserType;
}

export default function TodoApp({ userId, onGoHome }: TodoAppProps) {
  const currentCharacter = CHARACTERS[userId];

  // ==========================================
  // UNIFIED FAMILY STATE (Synchronized)
  //All profiles now share the identical family arrays
  // ==========================================
  
  // 1. Unified Family Todos
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('family_todos');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return DEFAULT_TODOS;
  });

  // 2. Unified Family Schedules
  const [schedules, setSchedules] = useState<Schedule[]>(() => {
    const saved = localStorage.getItem('family_schedules');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return DEFAULT_SCHEDULES;
  });

  // ==========================================
  // STATES & FILTERS
  // ==========================================
  const [activeCategory, setActiveCategory] = useState<string>('all');
  
  // For Mom Mode: Which child's data is Mom currently administering?
  const [momSelectedChild, setMomSelectedChild] = useState<'jian' | 'soan'>('jian');

  // Kids input text
  const [newTodoText, setNewTodoText] = useState<string>('');
  const [newTodoCategory, setNewTodoCategory] = useState<string>('study');

  // Hagwon schedule input state (for Mom admin)
  const [newSchedName, setNewSchedName] = useState<string>('');
  const [newSchedTime, setNewSchedTime] = useState<string>('');
  const [newSchedLocation, setNewSchedLocation] = useState<string>('');
  const [newSchedEmoji, setNewSchedEmoji] = useState<string>('🏫');

  // Chat game states
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answerText, setAnswerText] = useState<string>('');
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(() => {
    const saved = localStorage.getItem('family_journal');
    return saved ? JSON.parse(saved) : [];
  });

  // Celeb screen state
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationText, setCelebrationText] = useState('');

  // Real-time ticking Clock State
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  
  // Real-time Family Notifications State
  const [notifications, setNotifications] = useState<FamilyNotification[]>(() => {
    const saved = localStorage.getItem('family_notifications');
    try {
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showNotifOverlay, setShowNotifOverlay] = useState(false);

  // Clock ticking effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Shared Family State Cross-Tab/Role Polling (1s interval for pure client-side reactive multi-user experience)
  useEffect(() => {
    const syncInterval = setInterval(() => {
      // 1. Sync Todos
      const savedTodos = localStorage.getItem('family_todos');
      if (savedTodos) {
        try {
          const parsed = JSON.parse(savedTodos);
          if (JSON.stringify(parsed) !== JSON.stringify(todos)) {
            setTodos(parsed);
          }
        } catch (e) {
          console.error("Failed to parse todos on sync", e);
        }
      }

      // 2. Sync Schedules
      const savedSchedules = localStorage.getItem('family_schedules');
      if (savedSchedules) {
        try {
          const parsed = JSON.parse(savedSchedules);
          if (JSON.stringify(parsed) !== JSON.stringify(schedules)) {
            setSchedules(parsed);
          }
        } catch (e) {
          console.error("Failed to parse schedules on sync", e);
        }
      }

      // 3. Sync Journal
      const savedJournal = localStorage.getItem('family_journal');
      if (savedJournal) {
        try {
          const parsed = JSON.parse(savedJournal);
          if (JSON.stringify(parsed) !== JSON.stringify(journalEntries)) {
            setJournalEntries(parsed);
          }
        } catch (e) {
          console.error("Failed to parse journal on sync", e);
        }
      }

      // 4. Sync Notifications
      const savedNotifs = localStorage.getItem('family_notifications');
      if (savedNotifs) {
        try {
          const parsed = JSON.parse(savedNotifs);
          if (JSON.stringify(parsed) !== JSON.stringify(notifications)) {
            setNotifications(parsed);
          }
        } catch (e) {
          console.error("Failed to parse notifications on sync", e);
        }
      }
    }, 1000);
    return () => clearInterval(syncInterval);
  }, [todos, schedules, journalEntries, notifications]);

  // Save changes locally and set in localstorage
  useEffect(() => {
    localStorage.setItem('family_todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('family_schedules', JSON.stringify(schedules));
  }, [schedules]);

  useEffect(() => {
    localStorage.setItem('family_journal', JSON.stringify(journalEntries));
  }, [journalEntries]);

  useEffect(() => {
    localStorage.setItem('family_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Notification Creator Helper
  const createNotification = (
    sender: UserType, 
    receiver: 'jian' | 'soan' | 'mom' | 'all', 
    type: 'todo_added' | 'todo_completed' | 'schedule_added' | 'chat_answered', 
    title: string, 
    message: string
  ) => {
    const newNotif: FamilyNotification = {
      id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      sender,
      receiver,
      type,
      title,
      message,
      createdAt: new Date().toISOString(),
      readBy: [sender] // Creator already "read" it
    };
    
    // We update both local state and localstorage immediately to guarantee sync
    const nextNotifs = [newNotif, ...notifications].slice(0, 40);
    setNotifications(nextNotifs);
    localStorage.setItem('family_notifications', JSON.stringify(nextNotifs));
  };

  const markAllNotifsAsRead = () => {
    const updated = notifications.map(notif => {
      if (!notif.readBy.includes(userId)) {
        return { ...notif, readBy: [...notif.readBy, userId] };
      }
      return notif;
    });
    setNotifications(updated);
    localStorage.setItem('family_notifications', JSON.stringify(updated));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    localStorage.setItem('family_notifications', JSON.stringify([]));
  };

  // Determine which child context is currently being looked at
  // If mom is logged in, use her selector. If kid is logged in, use their own id.
  const targetChildId = userId === 'mom' ? momSelectedChild : userId;

  // READ-ONLY permission flag for kids (prevents additions & deletions)
  const isReadOnlyForKids = userId !== 'mom';

  // ==========================================
  // TODO OPERATORS
  // ==========================================
  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;

    // Create new todo for the active child context
    const newTodo: Todo = {
      id: `todo_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      text: newTodoText.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      category: newTodoCategory,
      user: targetChildId, // Assumes either 'jian' or 'soan'
    };

    setTodos([newTodo, ...todos]);
    
    // Create Alert Notification
    const senderTitle = CHARACTERS[userId].displayName;
    const receiverTargetLabel = CHARACTERS[targetChildId].displayName;
    createNotification(
      userId,
      targetChildId,
      'todo_added',
      `🪄 ${senderTitle}의 무지개 미션 도착!`,
      `"${newTodoText.trim()}" 미션이 ${receiverTargetLabel} 방에 새로 등록되었어요! 얼른 해 보아요! ⚡`
    );

    setNewTodoText('');
  };

  const handleToggleTodo = (id: string) => {
    setTodos(prevTodos => {
      const updated = prevTodos.map(todo => {
        if (todo.id === id) {
          const nextState = !todo.completed;
          if (nextState) {
            // Pick celebratory words depending on context
            const childName = todo.user === 'jian' ? '지안이' : '소안이';
            setCelebrationText(
              todo.user === 'soan' 
                ? `🐱 미미: 야옹! ${childName} 최고야 참 잘했어요! 💖` 
                : `👓 지안이 척척 클리어 아주 멋져요! 👍✨`
            );
            setShowCelebration(true);
            setTimeout(() => setShowCelebration(false), 2400);

            // Create notification for MOM or others
            createNotification(
              userId,
              'mom',
              'todo_completed',
              `🎉 ${childName}의 미션 클리어 별빛!`,
              `미션: "${todo.text}"을(를) 멋지게 끝내고 완료 체크했어요! 칭찬을 아끼지 마세요 🥰`
            );
          }
          return { ...todo, completed: nextState };
        }
        return todo;
      });
      return updated;
    });
  };

  const handleDeleteTodo = (id: string) => {
    if (isReadOnlyForKids) {
      alert("⚠️ 할 일 지우기는 오직 엄마 대장님만 가능해요!");
      return;
    }
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  // ==========================================
  // HAGWON SCHEDULE OPERATORS
  // ==========================================
  const handleAddSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchedName.trim() || !newSchedTime.trim()) return;

    const newSched: Schedule = {
      id: `sched_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      name: newSchedName.trim(),
      time: newSchedTime.trim(),
      user: targetChildId, // Target Jian or Soan
      location: newSchedLocation.trim() || undefined,
      emoji: newSchedEmoji || '🏫'
    };

    setSchedules([...schedules, newSched]);

    setCelebrationText(`🪄 ${CHARACTERS[targetChildId].displayName}의 새로운 학원 일정이 무지개 마법처럼 등록되었어요! 🏫`);
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 2000);

    // Create Notification about new hagwon
    const senderTitle = CHARACTERS[userId].displayName;
    const childName = CHARACTERS[targetChildId].displayName;
    createNotification(
      userId,
      targetChildId,
      'schedule_added',
      `🏫 ${childName}의 학원 스케줄 변경 요술!`,
      `"${newSchedName.trim()}" (${newSchedTime.trim()}) 일정이 추가되었어요! 시간에 맞춰 외출을 똑똑히 준비해요!`
    );

    setNewSchedName('');
    setNewSchedTime('');
    setNewSchedLocation('');
    setNewSchedEmoji('🏫');
  };

  const handleDeleteSchedule = (id: string) => {
    if (isReadOnlyForKids) {
      alert("⚠️ 학원 일정 편집은 오직 엄마만 수정할 수 있어요!");
      return;
    }
    setSchedules(prevSchedules => prevSchedules.filter(sched => sched.id !== id));
  };

  // ==========================================
  // CONVERSATIONAL CHAT OPERATORS
  // ==========================================
  const handleNextQuestion = () => {
    setCurrentQuestionIndex((prev) => (prev + 1) % QUESTIONS[userId].length);
    setAnswerText('');
  };

  const handleSaveAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answerText.trim()) return;

    const currentQuestion = QUESTIONS[userId][currentQuestionIndex];
    const newEntry: JournalEntry = {
      id: `journal_${Date.now()}`,
      question: currentQuestion.text,
      answer: answerText.trim(),
      time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
      user: userId
    };

    setJournalEntries([newEntry, ...journalEntries]);
    
    setCelebrationText("📝 일지 기록을 무지개 우체통에 쏙 넣었어요!");
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 1400);

    // Create notification about answer
    const senderName = CHARACTERS[userId].displayName;
    createNotification(
      userId,
      'mom',
      'chat_answered',
      `✨ ${senderName}의 일기 속삭임 우체통 도착!`,
      `생각 질문 질문에 "${answerText.trim()}"라고 기특하게 대답했어요! 귀엽게 봐주세요 💕`
    );

    setAnswerText('');
  };

  // ==========================================
  // CLEAN PRESETS
  // ==========================================
  const handleResetDefaults = () => {
    if (confirm("할 일과 일정을 처음 상태로 되돌릴까요? 작성한 원래 데이터가 지워집니다!")) {
      setTodos(DEFAULT_TODOS);
      setSchedules(DEFAULT_SCHEDULES);
      setJournalEntries([]);
    }
  };

  // ==========================================
  // CHILDFILTERED SUBSETS
  // ==========================================
  // Todos specifically matching the currently active child target
  const childTodos = todos.filter(t => t.user === targetChildId);
  const activeChildTodos = childTodos.filter(t => !t.completed);
  const completedChildTodos = childTodos.filter(t => t.completed);

  const filteredActiveTodos = activeChildTodos.filter(
    todo => activeCategory === 'all' || todo.category === activeCategory
  );
  const filteredCompletedTodos = completedChildTodos.filter(
    todo => activeCategory === 'all' || todo.category === activeCategory
  );

  // Schedules specifically matching the currently active child target, sorted chronologically
  const childSchedules = schedules
    .filter(s => s.user === targetChildId)
    .sort((a, b) => parseTimeToMinutes(a.time) - parseTimeToMinutes(b.time));

  // Calculation for active display stats
  const totalTargetTodos = childTodos.length;
  const completedTargetTodos = completedChildTodos.length;
  const completionRate = totalTargetTodos > 0 ? Math.round((completedTargetTodos / totalTargetTodos) * 100) : 0;

  // React component state hook handles profile pictures fallback beautifully
  const [localProfilePic, setLocalProfilePic] = useState(getCharacterImagePath(userId));
  useEffect(() => {
    setLocalProfilePic(getCharacterImagePath(userId));
  }, [userId]);

  return (
    <div className={`relative min-h-screen w-full flex flex-col p-4 sm:p-6 md:p-8 overflow-hidden bg-gradient-to-tr ${currentCharacter.bannerGradient} font-sans`}>
      
      {/* Full Celebration Confetti Sparks overlay */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center bg-white/10 backdrop-blur-3xs"
          >
            <div className="bg-white/95 p-6 rounded-3xl border-4 border-yellow-300 shadow-2xl flex flex-col items-center gap-3 max-w-sm sm:max-w-md mx-6 animate-bounce text-center">
              <span className="text-4xl">🎉✨💖</span>
              <p className="font-display text-2xl text-gray-800 leading-normal">
                {celebrationText}
              </p>
              <div className="flex gap-2 text-3xl">
                <span>⭐</span><span>🎈</span><span>🎨</span><span>🧸</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Sparkly Color Bubbles */}
      <div className="absolute top-4 left-6 w-20 h-20 rounded-full bg-yellow-200/40 opacity-50 blur-md animate-bubble-1" />
      <div className="absolute top-1/2 right-4 w-28 h-28 rounded-full bg-sky-200/40 opacity-50 blur-lg animate-bubble-2" />
      <div className="absolute bottom-6 left-8 w-24 h-24 rounded-full bg-pink-200/40 opacity-50 blur-md animate-bubble-3" />
      <div className="absolute top-1/4 right-1/3 w-16 h-16 rounded-full bg-purple-200/30 opacity-40 blur-xs animate-bubble-1" />

      {/* Real-time Ticking Clock & Notification Bell HUD Block */}
      <div className="relative w-full max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 mb-4 bg-white/75 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/40 shadow-xs z-30">
        
        {/* Left Side: Clock Widget */}
        <div className="flex items-center gap-2.5 text-left select-none">
          <div className="p-2 rounded-xl bg-amber-100 text-amber-600 animate-pulse">
            <Clock size={20} />
          </div>
          <div>
            <div className="text-xxs text-gray-400 font-extrabold tracking-wider uppercase">무지개 동산 실시간 시간 🕒</div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-base sm:text-lg font-black text-gray-800 leading-none">
                {currentTime.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}
              </span>
              <span className="text-xxs text-gray-500 font-bold">
                ({currentTime.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric', weekday: 'short' })})
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Notification Bell with Badge & Dropdown Trigger */}
        <div className="relative">
          <motion.button
            onClick={() => {
              setShowNotifOverlay(!showNotifOverlay);
              if (!showNotifOverlay) markAllNotifsAsRead();
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs shadow-3xs cursor-pointer transition-all border ${
              notifications.filter(n => !n.readBy.includes(userId)).length > 0
                ? 'bg-red-50 text-red-600 border-red-200 animate-bounce'
                : 'bg-white text-gray-600 border-gray-100 hover:bg-gray-50'
            }`}
          >
            {notifications.filter(n => !n.readBy.includes(userId)).length > 0 ? (
              <BellRing size={15} className="animate-wiggle text-red-500" />
            ) : (
              <Bell size={15} />
            )}
            <span>가족 알림장</span>
            {notifications.filter(n => !n.readBy.includes(userId)).length > 0 && (
              <span className="bg-red-500 text-white rounded-full px-1.5 py-0.5 text-xxs font-black leading-none">
                {notifications.filter(n => !n.readBy.includes(userId)).length}
              </span>
            )}
          </motion.button>

          {/* Interactive Notifications Roll Droplist */}
          <AnimatePresence>
            {showNotifOverlay && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2.5 w-80 sm:w-96 bg-white/98 backdrop-blur-md border border-gray-100 rounded-2xl p-4 shadow-xl z-50 text-left max-h-[420px] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-2.5 select-none">
                    <h5 className="font-display text-lg text-gray-800 flex items-center gap-1.5">
                      <BellRing size={16} className="text-pink-500" />
                      <span>무지개 우체통 알림 수신함</span>
                    </h5>
                    <button
                      onClick={clearAllNotifications}
                      className="text-xxs text-gray-400 hover:text-rose-500 font-extrabold cursor-pointer"
                    >
                      전체 비우기
                    </button>
                  </div>

                  {/* Message body */}
                  <div className="space-y-2 overflow-y-auto max-h-64 pr-1">
                    {notifications.length > 0 ? (
                      notifications.map(notif => {
                        const isUnread = !notif.readBy.includes(userId);
                        return (
                          <div 
                            key={notif.id} 
                            className={`p-2.5 rounded-xl border transition-colors flex flex-col relative text-left ${
                              isUnread 
                                ? 'bg-orange-50/50 border-orange-100' 
                                : 'bg-gray-50/50 border-gray-100'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xxs font-extrabold text-pink-500">
                                🔔 {notif.title}
                              </span>
                              <span className="text-xxss text-gray-400 font-bold">
                                {new Date(notif.createdAt).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <p className="text-xs text-gray-700 font-extrabold mt-1 leading-normal whitespace-pre-wrap">
                              {notif.message}
                            </p>
                            {isUnread && (
                              <div className="absolute top-1 right-2 w-1.5 h-1.5 bg-orange-500 rounded-full" />
                            )}
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-10 text-gray-400 text-xs font-bold italic select-none">
                        📭 수신함에 아직 전달된 알림이 없어요.
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-2 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xxs text-gray-400 font-bold select-none">다른 탭/유저 변경 시 1초 내로 쏙 뜹니다!</span>
                  <button
                    onClick={() => {
                      markAllNotifsAsRead();
                      setShowNotifOverlay(false);
                    }}
                    className="bg-gray-100 text-gray-700 hover:bg-gray-200 text-xxs font-extrabold px-3 py-1 rounded-lg cursor-pointer"
                  >
                    확인완료
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Navigation Header */}
      <header className="relative w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 sm:mb-8 z-10">
        
        {/* Go back Home Selector */}
        <motion.button
          onClick={onGoHome}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 backdrop-blur-sm text-gray-700 font-bold border border-gray-100 hover:bg-white shadow-xs hover:shadow-md cursor-pointer transition-all text-base shrink-0 self-start sm:self-auto"
        >
          <Home size={18} className="text-pink-500" />
          <span>🚪 문 닫고 거실로 가기</span>
        </motion.button>

        {/* Dynamic Multi-user Navigation and state titles */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-pink-100 text-pink-600 font-bold text-xs shadow-3xs mb-1">
            <Sparkles size={12} className="animate-spin text-amber-500" />
            실시간 온가족 동기화 탑재
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-gray-800 drop-shadow-3xs tracking-tight">
            {userId === 'mom' 
              ? '🪄 마법 주방: 엄마 대장님 관리실 ⭐' 
              : userId === 'soan' 
                ? '🎀 소안이와 고양이 미미의 방 🐱' 
                : '⚡ 똑똑이 지안이의 보물창고 👓'}
          </h2>
        </div>

        {/* Progress Display */}
        <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-full px-5 py-2 border border-white/20 shadow-xs shrink-0 w-full sm:w-auto justify-between sm:justify-start">
          <div className="flex flex-col text-right">
            <span className="text-xs text-gray-400 font-bold">{CHARACTERS[targetChildId].displayName} 할 일 진행도</span>
            <span className="font-display text-2xl text-gray-800 leading-none mt-1">
              {completionRate}% ({completedTargetTodos}/{totalTargetTodos}개)
            </span>
          </div>
          {/* Progress Circular Icon */}
          <div className="relative w-11 h-11 flex items-center justify-center">
            <svg className="w-11 h-11 transform -rotate-90">
              <circle
                cx="22"
                cy="22"
                r="18"
                className="stroke-gray-100 fill-none"
                strokeWidth="4"
              />
              <circle
                cx="22"
                cy="22"
                r="18"
                className={`stroke-${CHARACTERS[targetChildId].primaryColor}-500 fill-none transition-all duration-500`}
                strokeWidth="4"
                strokeDasharray={2 * Math.PI * 18}
                strokeDashoffset={2 * Math.PI * 18 * (1 - completionRate / 100)}
              />
            </svg>
            <div className="absolute text-base filter drop-shadow font-sans">
              {completionRate === 100 ? '👑' : '⭐'}
            </div>
          </div>
        </div>
      </header>

      {/* ADMIN CONTROL FOR MOM: Switch target kid */}
      {userId === 'mom' && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full max-w-7xl mx-auto bg-white/95 backdrop-blur-md rounded-3xl p-5 border-4 border-purple-300 shadow-lg mb-6 z-10 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 text-left">
            <span className="text-3xl">🔮</span>
            <div>
              <h4 className="font-display text-2xl text-purple-950">엄마 요술봉 제어판</h4>
              <p className="text-gray-500 text-xs sm:text-sm font-bold">지금 어떤 아이의 할 일과 학원 일정을 써줄까요? 뚝딱 골라주세요!</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Choose Jian */}
            <button
              onClick={() => setMomSelectedChild('jian')}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-display text-xl transition-all cursor-pointer ${
                momSelectedChild === 'jian'
                  ? 'bg-emerald-500 text-white shadow-md border-b-4 border-emerald-700'
                  : 'bg-emerald-50 text-emerald-800 border-2 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <span>👓</span>
              <span>지안이 일지/식단 관리</span>
            </button>

            {/* Choose Soan */}
            <button
              onClick={() => setMomSelectedChild('soan')}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-display text-xl transition-all cursor-pointer ${
                momSelectedChild === 'soan'
                  ? 'bg-rose-500 text-white shadow-md border-b-4 border-rose-700'
                  : 'bg-rose-50 text-rose-800 border-2 border-rose-200 hover:bg-rose-100'
              }`}
            >
              <span>🐱</span>
              <span>소안이 일지/미미 관리</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* Main Grid: 3 columns layout */}
      <main className="relative flex-1 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start z-10">
        
        {/* ======================================================== */}
        {/* COLUMN 1: CHARACTER PIC & CHAT GAME (Col-span: 3) */}
        {/* ======================================================== */}
        <section className="md:col-span-3 flex flex-col gap-6 w-full">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className={`relative rounded-3xl bg-white/95 backdrop-blur-md p-5 shadow-lg border-4 border-${currentCharacter.primaryColor}-200 overflow-hidden flex flex-col items-center text-center`}
          >
            {/* Highlight current character context inside Mom Mode */}
            {userId === 'mom' && (
              <div className="absolute top-2 right-2 bg-purple-600 text-white text-xxs font-bold px-2 py-0.5 rounded-full z-10">
                MOM ADMIN
              </div>
            )}
            
            {/* Top decorative stripe */}
            <div className={`absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-${currentCharacter.primaryColor}-300 to-${currentCharacter.accentColor}-300`} />
            
            {/* Profile Pic wrapper */}
            <div className={`relative w-36 h-36 rounded-full overflow-hidden border-4 border-${currentCharacter.primaryColor}-400 shadow-md group mt-3 mb-2 bg-gray-50 flex-shrink-0`}>
              <img
                src={localProfilePic}
                referrerPolicy="no-referrer"
                onError={() => {
                  if (userId === 'soan') setLocalProfilePic('/input_file_0.png');
                  if (userId === 'jian') setLocalProfilePic('/input_file_1.png');
                  if (userId === 'mom') setLocalProfilePic('https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400');
                }}
                alt={currentCharacter.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                style={{ 
                  objectPosition: (localProfilePic === '/input_file_0.png') ? '35% 45%' : (localProfilePic === '/input_file_1.png') ? '58% 30%' : (localProfilePic === '/input_file_2.png') ? 'center 30%' : 'center center'
                }} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
            </div>

            <span className="text-4xl mt-1 filter drop-shadow-xs">{currentCharacter.emoji}</span>
            <h3 className="font-display text-2xl text-gray-800 mt-1">{currentCharacter.displayName}</h3>
            <p className="text-gray-500 text-xs font-bold leading-relaxed max-w-xs mb-4">
              {userId === 'mom' 
                ? `현재 관리 대상: ${CHARACTERS[momSelectedChild].displayName}` 
                : currentCharacter.description}
            </p>

            {/* Questions panel ("질문을 해줘. 나에게") */}
            <div className="w-full relative mt-1 bg-amber-50/90 rounded-2xl p-4 border-2 border-amber-200 text-left">
              <div className="flex items-center gap-1.5 mb-1.5 text-amber-800 font-extrabold text-xs">
                <MessageCircle size={14} />
                <span>
                  {userId === 'soan' 
                    ? '🐱 미미 고양이의 일기 질문' 
                    : userId === 'jian' 
                      ? '👓 지안 똑똑이의 생각 질문' 
                      : '👩‍👦 엄마의 하루 육아 마음 질문'}
                </span>
              </div>

              {/* Display Question text */}
              <h4 className="text-gray-800 font-bold text-sm leading-normal mb-3 min-h-[44px]">
                "{QUESTIONS[userId][currentQuestionIndex].text}"
              </h4>

              {/* Form Input for Kids' Answer */}
              <form onSubmit={handleSaveAnswer} className="space-y-2">
                <div className="relative">
                  <input
                    type="text"
                    value={answerText}
                    onChange={(e) => setAnswerText(e.target.value)}
                    placeholder="여기에 소근소근 답을 적어주세요! ✍️"
                    className="w-full bg-white border-2 border-amber-100 text-xs focus:border-amber-400 focus:outline-none rounded-xl px-2.5 py-1.5 pr-8 text-gray-700 placeholder-amber-900/40 font-bold"
                  />
                  <button
                    type="submit"
                    disabled={!answerText.trim()}
                    className="absolute right-1.5 top-1 p-1 rounded-lg bg-amber-400 hover:bg-amber-500 text-white disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="text-xxs text-amber-700 hover:text-amber-900 flex items-center gap-0.5 font-extrabold cursor-pointer"
                  >
                    🔮 다른 질문 받아보기
                    <ChevronRight size={10} />
                  </button>
                  <span className="text-xxs text-amber-900/60 font-semibold leading-none">
                    질문 {QUESTIONS[userId].length}개 중 {currentQuestionIndex + 1}
                  </span>
                </div>
              </form>
            </div>

          </motion.div>

          {/* Journal Submissions List (Brief) */}
          {journalEntries.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/95 backdrop-blur-md rounded-3xl p-4 shadow-md border border-white/40 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-display text-lg text-gray-800 flex items-center gap-1">
                  📖 기록된 오늘의 대화장
                </h4>
                <button
                  onClick={() => {
                    if (confirm("대화 일지를 전부 다 지울까요?")) setJournalEntries([]);
                  }}
                  className="text-gray-400 hover:text-rose-500 font-bold text-xxs cursor-pointer"
                >
                  비우기
                </button>
              </div>

              <div className="max-h-40 overflow-y-auto space-y-2.5 pr-1">
                {journalEntries
                  .filter(entry => entry.user === userId)
                  .map((entry) => (
                    <div key={entry.id} className="p-2.5 bg-gray-50 rounded-xl border border-gray-100 text-left flex flex-col">
                      <span className="text-xxs font-extrabold text-pink-500 mb-0.5">⏱️ 오늘 {entry.time} 기록</span>
                      <span className="text-xxs text-gray-400 italic line-clamp-1">Q: {entry.question}</span>
                      <span className="text-xs text-gray-800 font-bold mt-1 bg-white p-1 rounded border border-gray-100">💡 {entry.answer}</span>
                    </div>
                  ))}
              </div>
            </motion.div>
          )}

        </section>

        {/* ======================================================== */}
        {/* COLUMN 2: TODOS ENGINE (Col-span: 6) */}
        {/* ======================================================== */}
        <section className="md:col-span-6 flex flex-col gap-5 w-full">
          
          {/* Add Todo panel ONLY visible or active for Mom - Kids get cute warning card instead */}
          {isReadOnlyForKids ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-purple-50/90 border-2 border-dashed border-purple-200 p-4 rounded-3xl flex items-center gap-3 text-left"
            >
              <span className="text-2xl animate-spin">🪄</span>
              <div>
                <h5 className="font-display text-lg text-purple-950 font-bold">사랑스러운 대장 토끼 수칙</h5>
                <p className="text-gray-600 text-xs sm:text-sm font-bold">
                  지금 모드는 <strong className="text-pink-600">"{CHARACTERS[userId].displayName}"</strong> 전용방이에요.
                  새로운 숙제와 할 일은 <strong className="text-purple-700">"엄마 대장 모드"</strong>에서 써주고 지울 수 있어요! 
                  지안이 소안이는 할 일을 해내고 별표 완료를 콕! 눌러주세요 ⭐
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`rounded-3xl bg-white p-5 shadow-lg border-4 border-purple-200 text-left`}
            >
              <h3 className="font-display text-2xl text-purple-900 mb-3 flex items-center gap-1.5">
                <PlusCircle className="text-purple-600 animate-pulse" size={22} />
                엄마표 {CHARACTERS[targetChildId].displayName} 할 일 쓰기 📝
              </h3>

              <form onSubmit={handleAddTodo} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={newTodoText}
                    onChange={(e) => setNewTodoText(e.target.value)}
                    placeholder={`${CHARACTERS[targetChildId].displayName}가 오늘 끝내야 할 예쁜 임무를 적어주세요... 🌸`}
                    className="flex-1 bg-gray-50 focus:bg-white text-sm text-gray-800 border-2 border-slate-200 focus:border-purple-400 focus:outline-none rounded-2xl px-3 py-2.5 font-bold skeleton-placeholder"
                  />

                  <select
                    value={newTodoCategory}
                    onChange={(e) => setNewTodoCategory(e.target.value)}
                    className="bg-gray-50 px-3 py-2.5 rounded-2xl border-2 border-slate-200 focus:outline-none focus:border-purple-400 text-gray-700 font-extrabold text-sm cursor-pointer"
                  >
                    {CATEGORIES.filter(c => c.value !== 'all').map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.emoji} {cat.label}
                      </option>
                    ))}
                  </select>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-display text-lg px-5 py-2.5 rounded-2xl shadow-sm transition-all flex items-center justify-center gap-1 cursor-pointer shrink-0"
                  >
                    <Plus size={16} />
                    <span>추가!</span>
                  </motion.button>
                </div>
              </form>
            </motion.div>
          )}

          {/* Categories Filters bar */}
          <div className="flex flex-wrap items-center gap-1.5 justify-start">
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full font-bold border text-xs shadow-3xs select-none transition-all cursor-pointer ${
                  activeCategory === cat.value
                    ? `bg-${CHARACTERS[targetChildId].primaryColor}-500 text-white border-${CHARACTERS[targetChildId].primaryColor}-500`
                    : 'bg-white text-gray-600 border-gray-100 hover:bg-gray-50'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Divided Columns - Unfinished vs Finished */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full items-start">
            
            {/* COLUMN A: "아직 해야 하고 남은 일들 🥺" */}
            <div className="p-4 rounded-3xl bg-amber-500/10 border-2 border-dashed border-amber-300 w-full flex flex-col text-left">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-display text-xl text-amber-900 flex items-center gap-1">
                  <span>아직 남은 일들 🥺</span>
                </h4>
                <span className="bg-amber-400 text-white px-2 py-0.5 rounded-lg text-xxs font-extrabold shadow-3xs">
                  {filteredActiveTodos.length}개
                </span>
              </div>

              <div className="space-y-2.5 min-h-[300px] flex-1">
                <AnimatePresence initial={false}>
                  {filteredActiveTodos.length > 0 ? (
                    filteredActiveTodos.map((todo) => {
                      const categoryObj = CATEGORIES.find(c => c.value === todo.category);
                      return (
                        <motion.div
                          key={todo.id}
                          initial={{ opacity: 0, x: -15 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          layout
                          className="group relative bg-white rounded-2xl p-3 shadow-3xs border border-orange-50 hover:shadow-xs transition-all flex items-center justify-between gap-2 overflow-hidden"
                        >
                          <div className="flex items-center gap-2.5 flex-1 min-w-0">
                            {/* Toggle checkbox */}
                            <button
                              type="button"
                              onClick={() => handleToggleTodo(todo.id)}
                              className="text-gray-300 hover:text-amber-500 cursor-pointer transition-colors flex-shrink-0"
                            >
                              <Circle size={19} className="stroke-[2.5]" />
                            </button>

                            {/* Text click trigger */}
                            <span 
                              onClick={() => handleToggleTodo(todo.id)}
                              className="text-sm text-gray-700 font-extrabold hover:text-amber-700 cursor-pointer select-none py-0.5 block break-all leading-snug"
                            >
                              {todo.text}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <div className="px-1.5 py-0.5 rounded bg-orange-50 text-orange-700 font-bold text-xxs">
                              {categoryObj ? categoryObj.emoji : '✏️'}
                            </div>

                            {/* Trash delete (Visible ONLY for Mom Mode) */}
                            {!isReadOnlyForKids && (
                              <button
                                onClick={() => handleDeleteTodo(todo.id)}
                                className="text-gray-300 hover:text-rose-500 p-1 rounded hover:bg-rose-50 cursor-pointer transition-colors"
                              >
                                <Trash2 size={14} />
                              </button>
                            )}
                          </div>
                        </motion.div>
                      );
                    })
                  ) : (
                    <motion.div 
                      key="empty-active-msg"
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }}
                      className="h-full flex flex-col items-center justify-center py-16 text-center text-gray-400 font-semibold"
                    >
                      <Smile size={28} className="text-gray-300 mb-1.5 stroke-[1.5]" />
                      <span className="text-xs">우와! 남은 할 일이 전혀 없어요.</span>
                      <span className="text-xxs text-gray-400 mt-0.5">매일매일 완수하는 멋쟁이! 🔥</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* COLUMN B: "참 잘했어요 다 끝낸 일들 🎉" */}
            <div className="p-4 rounded-3xl bg-emerald-500/10 border-2 border-dashed border-emerald-300 w-full flex flex-col text-left">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-display text-xl text-emerald-950 flex items-center gap-1">
                  <span>참 잘했어요! 완료 🎉</span>
                </h4>
                <span className="bg-emerald-500 text-white px-2 py-0.5 rounded-lg text-xxs font-extrabold shadow-3xs">
                  {filteredCompletedTodos.length}개
                </span>
              </div>

              <div className="space-y-2.5 min-h-[300px] flex-1">
                <AnimatePresence initial={false}>
                  {filteredCompletedTodos.length > 0 ? (
                    filteredCompletedTodos.map((todo) => {
                      const categoryObj = CATEGORIES.find(c => c.value === todo.category);
                      return (
                        <motion.div
                          key={todo.id}
                          initial={{ opacity: 0, x: 15 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          layout
                          className="group relative bg-white/80 rounded-2xl p-3 shadow-3xs border border-emerald-50 flex items-center justify-between gap-2 overflow-hidden"
                        >
                          <div className="flex items-center gap-2.5 flex-1 min-w-0">
                            {/* Checked icon toggle */}
                            <button
                              type="button"
                              onClick={() => handleToggleTodo(todo.id)}
                              className="text-emerald-500 cursor-pointer transition-colors flex-shrink-0"
                            >
                              <CheckCircle2 size={19} className="stroke-[2.5]" />
                            </button>

                            {/* Text with strike-through as requested */}
                            <span 
                              onClick={() => handleToggleTodo(todo.id)}
                              className="text-sm text-gray-400 font-bold line-through hover:text-emerald-600 decoration-emerald-500 decoration-2 cursor-pointer select-none py-0.5 block break-all leading-snug"
                            >
                              {todo.text}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <div className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-xxs">
                              {categoryObj ? categoryObj.emoji : '✏️'}
                            </div>

                            {/* Trash delete (Visible ONLY for Mom Mode) */}
                            {!isReadOnlyForKids && (
                              <button
                                onClick={() => handleDeleteTodo(todo.id)}
                                className="text-gray-300 hover:text-rose-500 p-1 rounded hover:bg-rose-50 cursor-pointer transition-colors"
                              >
                                <Trash2 size={14} />
                              </button>
                            )}
                          </div>
                        </motion.div>
                      );
                    })
                  ) : (
                    <motion.div 
                      key="empty-completed-msg"
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }}
                      className="h-full flex flex-col items-center justify-center py-16 text-center text-gray-400"
                    >
                      <Award size={28} className="text-gray-300 mb-1.5 stroke-[1.5]" />
                      <span className="text-xs font-bold">끝낸 일이 보이지 않아요.</span>
                      <span className="text-xxs text-gray-400 mt-0.5">할 일을 체크해서 무지개를 비춰봐요!</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>

        </section>

        {/* ======================================================== */}
        {/* COLUMN 3: HAGWON ACADEMY SCHEDULE (Col-span: 3) */}
        {/* ======================================================== */}
        <section className="md:col-span-3 flex flex-col gap-5 w-full">
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className={`rounded-3xl bg-white p-4.5 shadow-lg border-4 border-indigo-200 text-left`}
          >
            <div className="flex items-center justify-between mb-3 border-b border-indigo-100 pb-2.5">
              <h3 className="font-display text-xl text-teal-950 flex items-center gap-1">
                <Calendar className="text-indigo-600 animate-pulse" size={18} />
                <span>오늘의 학원 스케줄 🏫</span>
              </h3>
              <span className="text-xxs font-extrabold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded">
                {CHARACTERS[targetChildId].name}
              </span>
            </div>

            {/* List of custom academy classes */}
            <div className="space-y-3 min-h-[160px] max-h-[380px] overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {childSchedules.length > 0 ? (
                  childSchedules.map((sched) => (
                    <motion.div
                      key={sched.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="group relative bg-gradient-to-br from-indigo-50/50 to-sky-50 p-3 rounded-xl border border-indigo-100 flex flex-col justify-between transition-all hover:bg-indigo-50"
                    >
                      <div className="flex items-start justify-between gap-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-base font-sans">{sched.emoji}</span>
                          <span className="font-display text-sm tracking-tight text-gray-800 leading-snug">{sched.name}</span>
                        </div>

                        {/* Delete button (VISIBLE ONLY FOR MOM) */}
                        {!isReadOnlyForKids && (
                          <button
                            onClick={() => handleDeleteSchedule(sched.id)}
                            className="text-gray-300 hover:text-rose-500 p-0.5 rounded cursor-pointer transition-colors"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>

                      <div className="mt-2 space-y-1">
                        <div className="flex items-center gap-1 text-xxs font-extrabold text-indigo-700">
                          <Clock size={10} />
                          <span>{sched.time}</span>
                        </div>
                        {sched.location && (
                          <div className="flex items-center gap-1 text-xxs font-bold text-gray-400 truncate">
                            <MapPin size={9} className="text-rose-400" />
                            <span>{sched.location}</span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-10 text-gray-400 text-xs font-bold italic">
                    🏠 지안/소안 스케줄이 비어있어요!
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Mom's scheduler editor form (VISIBLE ONLY IN MOM MODE) */}
            {userId === 'mom' && (
              <div className="mt-4 pt-3.5 border-t border-dashed border-indigo-100 flex flex-col gap-2">
                <span className="text-xxs font-bold text-purple-600">🪄 신규 학원 시간표 추가</span>
                
                <form onSubmit={handleAddSchedule} className="space-y-1.5">
                  <input
                    type="text"
                    value={newSchedName}
                    onChange={(e) => setNewSchedName(e.target.value)}
                    placeholder="영어 학원, 피아노 교실 등"
                    required
                    className="w-full bg-indigo-50 text-xxs font-bold px-2.5 py-1.5 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-400 border border-indigo-100 rounded-lg text-gray-700"
                  />
                  <input
                    type="text"
                    value={newSchedTime}
                    onChange={(e) => setNewSchedTime(e.target.value)}
                    placeholder="예) 오후 03:00 ~ 04:30"
                    required
                    className="w-full bg-indigo-50 text-xxs font-bold px-2.5 py-1.5 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-400 border border-indigo-100 rounded-lg text-gray-700"
                  />
                  <input
                    type="text"
                    value={newSchedLocation}
                    onChange={(e) => setNewSchedLocation(e.target.value)}
                    placeholder="위치 (예: 학원상가 302호)"
                    className="w-full bg-indigo-50 text-xxs font-bold px-2.5 py-1.5 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-400 border border-indigo-100 rounded-lg text-gray-700"
                  />
                  
                  <div className="flex gap-1 items-center">
                    <select
                      value={newSchedEmoji}
                      onChange={(e) => setNewSchedEmoji(e.target.value)}
                      className="bg-indigo-50 text-xxs font-bold px-2.5 py-1.5 border border-indigo-100 rounded-lg cursor-pointer"
                    >
                      <option value="🏫">🏫 학원</option>
                      <option value="🥋">🥋 한글/운동</option>
                      <option value="🎹">🎹 피아노</option>
                      <option value="🏊">🏊 수영</option>
                      <option value="🎨">🎨 미술</option>
                      <option value="📚">📚 독서</option>
                    </select>

                    <button
                      type="submit"
                      className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-display text-xs p-1.5 rounded-lg shadow-sm font-extrabold cursor-pointer text-center"
                    >
                      일정 등록하기 🪄
                    </button>
                  </div>
                </form>
              </div>
            )}

          </motion.div>

          {/* Setup reset backup button */}
          <div className="flex justify-end gap-1 px-1">
            <button
              onClick={handleResetDefaults}
              className="text-xxs text-gray-400 hover:text-pink-600 font-extrabold flex items-center gap-0.5 px-2 py-1 rounded hover:bg-white/50 transition-colors cursor-pointer"
            >
              <RotateCcw size={10} />
              공장초기화 하기
            </button>
          </div>

        </section>

      </main>

      {/* Playful footer card */}
      <footer className="mt-12 text-center text-gray-500 text-xs font-bold bg-white/70 backdrop-blur-xs py-3 border border-white/40 shadow-xs rounded-full max-w-lg mx-auto z-10 w-full select-none">
        🏆 기특한 지안이와 사랑둥이 소안이, 그리고 매직 퀸 아기토끼 구출단 엄마 파이팅! ✨
      </footer>

    </div>
  );
}
