/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CHARACTERS, UserType } from '../types';
import { HelpCircle, X, CheckCircle, Smartphone, Wifi, Globe } from 'lucide-react';

const JIAN_ASSET = new URL('../assets/images/jian_girl_1780638612853.png', import.meta.url).href;
const SOAN_ASSET = new URL('../assets/images/mimi_cat_1780638595789.png', import.meta.url).href;
const MOM_ASSET = new URL('../assets/images/mom_portrait_1780640427099.png', import.meta.url).href;

interface UserSelectionProps {
  onSelectUser: (user: UserType) => void;
}

export default function UserSelection({ onSelectUser }: UserSelectionProps) {
  // Use state to track image loading errors and use fallbacks
  const [jianImg, setJianImg] = useState(JIAN_ASSET);
  const [soanImg, setSoanImg] = useState(SOAN_ASSET);
  const [momImg, setMomImg] = useState(MOM_ASSET);
  
  // State for user helper modal
  const [showHelp, setShowHelp] = useState(false);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 overflow-hidden bg-radial from-amber-100 via-indigo-50 to-pink-100 font-sans">
      
      {/* Super Colorful Floating Decorative Background Bubbles */}
      <div className="absolute top-12 left-10 w-24 h-24 rounded-full bg-pink-300 opacity-40 blur-lg animate-bubble-1" />
      <div className="absolute top-40 right-16 w-36 h-36 rounded-full bg-yellow-300 opacity-40 blur-xl animate-bubble-2" />
      <div className="absolute bottom-16 left-1/4 w-32 h-32 rounded-full bg-emerald-300 opacity-40 blur-lg animate-bubble-3" />
      <div className="absolute bottom-24 right-12 w-28 h-28 rounded-full bg-purple-300 opacity-40 blur-lg animate-bubble-1" />
      <div className="absolute top-1/2 left-12 w-16 h-16 rounded-full bg-cyan-300 opacity-35 blur-md animate-bubble-2" />

      {/* Main Title Wrapper */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 15 }}
        className="text-center z-10 mb-8 sm:mb-12 mt-4"
      >
        <span className="inline-block px-4 py-1.5 rounded-full bg-white/80 shadow-xs border border-pink-200 text-pink-600 font-bold text-sm sm:text-base leading-none tracking-wide mb-3 animate-pulse">
          ✨ 지안이와 소안이의 행복한 무지개 계획표 ✨
        </span>
        <h1 
          id="main-app-title"
          className="font-display text-4xl sm:text-5xl md:text-6xl text-gray-800 drop-shadow-xs tracking-tight leading-normal"
        >
          🌈 우리 가족 할 일 방에 놀러오세요!
        </h1>
        <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto font-semibold px-4 mt-2">
          지안이와 소안이는 멋지게 할 일을 완료하고 체크해 봐요! 💖<br />
          엄마 대장님은 새로운 미션과 학원 스케줄을 추가/삭제할 수 있어요 🪄
        </p>
      </motion.div>

      {/* User Selection Cards Grid - Responsive 3 Column Bento Box */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl z-10 px-2">
        
        {/* JIAN (지안) Card */}
        <motion.div
          onClick={() => onSelectUser('jian')}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', damping: 12, delay: 0.1 }}
          className="cursor-pointer group relative bg-white/95 backdrop-blur-md rounded-3xl p-5 shadow-lg border-4 border-emerald-300 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-200/50 transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            {/* Profile Card Header */}
            <div className="flex justify-between items-center mb-4">
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200">
                {CHARACTERS.jian.role}
              </span>
              <span className="text-2xl filter drop-shadow">
                {CHARACTERS.jian.emoji}
              </span>
            </div>

            {/* Profile Picture with intelligent onError fallback handler */}
            <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-sm bg-emerald-50 mb-4 transition-all group-hover:shadow">
              <img
                src={jianImg}
                referrerPolicy="no-referrer"
                alt="지안이"
                onError={() => {
                  // Fall back from generated asset to source camera photos
                  setJianImg('/input_file_1.png');
                }}
                className="absolute inset-0 w-full h-full object-cover filter brightness-[1.03] group-hover:scale-105 transition-all duration-500"
                style={{ objectPosition: jianImg === '/input_file_1.png' ? '58% 30%' : 'center center' }} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-2 left-2 text-white text-xs font-bold bg-emerald-600/75 rounded-lg px-2 py-0.5 backdrop-blur-xs">
                안경 낀 똑똑이 지안 👓
              </div>
            </div>

            <div className="text-center px-1">
              <h2 className="font-display text-3xl text-gray-800 group-hover:text-emerald-600 transition-colors">
                {CHARACTERS.jian.displayName} 방 🚪
              </h2>
              <p className="text-gray-500 font-bold text-sm mt-1.5 leading-relaxed">
                {CHARACTERS.jian.description}
              </p>
            </div>
          </div>

          <div className="mt-5 py-3.5 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 font-extrabold text-center text-lg group-hover:bg-emerald-500 group-hover:text-white transition-all">
            지안이 모드 시작하기 ⚡
          </div>
        </motion.div>

        {/* SOAN (소안) Card */}
        <motion.div
          onClick={() => onSelectUser('soan')}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', damping: 12, delay: 0.2 }}
          className="cursor-pointer group relative bg-white/95 backdrop-blur-md rounded-3xl p-5 shadow-lg border-4 border-rose-300 hover:border-rose-400 hover:shadow-xl hover:shadow-rose-200/50 transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            {/* Profile Card Header */}
            <div className="flex justify-between items-center mb-4">
              <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold border border-rose-200">
                {CHARACTERS.soan.role}
              </span>
              <span className="text-2xl filter drop-shadow">
                {CHARACTERS.soan.emoji}
              </span>
            </div>

            {/* Profile Picture with intelligent onError fallback handler */}
            <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-sm bg-rose-50 mb-4 transition-all group-hover:shadow">
              <img
                src={soanImg}
                referrerPolicy="no-referrer"
                alt="소안이 코끼리 고양이 미미"
                onError={() => {
                  setSoanImg('/input_file_0.png');
                }}
                className="absolute inset-0 w-full h-full object-cover filter brightness-[1.03] group-hover:scale-105 transition-all duration-500"
                style={{ objectPosition: soanImg === '/input_file_0.png' ? '35% 45%' : 'center center' }} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-2 left-2 text-white text-xs font-bold bg-pink-500/75 rounded-lg px-2 py-0.5 backdrop-blur-xs">
                하얀 솜인형 미미 방 🐱
              </div>
            </div>

            <div className="text-center px-1">
              <h2 className="font-display text-3xl text-gray-800 group-hover:text-rose-600 transition-colors">
                {CHARACTERS.soan.displayName} 방 🚪
              </h2>
              <p className="text-gray-500 font-bold text-sm mt-1.5 leading-relaxed">
                {CHARACTERS.soan.description}
              </p>
            </div>
          </div>

          <div className="mt-5 py-3.5 rounded-2xl bg-rose-50 border border-rose-100 text-rose-700 font-extrabold text-center text-lg group-hover:bg-rose-500 group-hover:text-white transition-all">
            소안이 모드 시작하기 ⚡
          </div>
        </motion.div>

        {/* MOM (엄마) Mode Card */}
        <motion.div
          onClick={() => onSelectUser('mom')}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', damping: 12, delay: 0.3 }}
          className="cursor-pointer group relative bg-white/95 backdrop-blur-md rounded-3xl p-5 shadow-lg border-4 border-purple-300 hover:border-purple-400 hover:shadow-xl hover:shadow-purple-200/50 transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            {/* Profile Card Header */}
            <div className="flex justify-between items-center mb-4">
              <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold border border-purple-200 animate-pulse">
                {CHARACTERS.mom.role}
              </span>
              <span className="text-2xl filter drop-shadow">
                {CHARACTERS.mom.emoji}
              </span>
            </div>

            {/* Profile Picture for Mom */}
            <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-sm bg-purple-50 mb-4 transition-all group-hover:shadow">
              <img
                src={momImg}
                referrerPolicy="no-referrer"
                alt="엄마 대장 모드"
                onError={() => {
                  setMomImg('https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400');
                }}
                className="absolute inset-0 w-full h-full object-cover filter brightness-[1.01] group-hover:scale-105 transition-all duration-500"
                style={{ objectPosition: 'center 30%' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-2 left-2 text-white text-xs font-bold bg-purple-600/75 rounded-lg px-2 py-0.5 backdrop-blur-xs">
                관리대장 엄마 모드 🪄
              </div>
            </div>

            <div className="text-center px-1">
              <h2 className="font-display text-3xl text-gray-800 group-hover:text-purple-600 transition-colors">
                {CHARACTERS.mom.displayName} 방 🚪
              </h2>
              <p className="text-gray-500 font-bold text-sm mt-1.5 leading-relaxed">
                {CHARACTERS.mom.description}
              </p>
            </div>
          </div>

          <div className="mt-5 py-3.5 rounded-2xl bg-purple-50 border border-purple-100 text-purple-700 font-extrabold text-center text-lg group-hover:bg-purple-500 group-hover:text-white transition-all">
            엄마 관리실 입장하기 🪄🌟
          </div>
        </motion.div>

      </div>

      {/* Interactive Family Usage Guide Trigger Widget */}
      <motion.button
        onClick={() => setShowHelp(true)}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="mt-8 z-10 flex items-center gap-2.5 px-6 py-3 bg-gradient-to-r from-orange-450 via-pink-400 to-amber-400 text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-md cursor-pointer hover:shadow-lg transition-all select-none border border-amber-200"
      >
        <HelpCircle size={20} className="animate-bounce" />
        <span>💡 자녀 기기 '13세 제한오류' 해결법 & 온가족 연동 꿀팁 보기!</span>
      </motion.button>

      {/* Popup Help Dialog Card Backdrop */}
      <AnimatePresence>
        {showHelp && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 max-h-[90vh] overflow-y-auto text-left"
            >
              <button
                onClick={() => setShowHelp(false)}
                className="absolute top-4 right-4 p-2 bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-gray-800 rounded-full transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              <div className="text-center mb-6">
                <span className="inline-block px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-black rounded-full mb-2 uppercase tracking-wider">
                  지안 & 소안가족 사용 설명서 🌈
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-gray-800 font-black tracking-tight leading-snug">
                  온가족이 함께 쓰는 소중한 방법 💖
                </h3>
                <p className="text-gray-500 font-bold text-xs sm:text-sm mt-1">
                  아이들 요술 계획표 스마트 보드를 쉽고 행복하게 시작하세요!
                </p>
              </div>

              {/* Informative Cards Grid */}
              <div className="space-y-4">
                
                {/* 1. Under-13 Issue Card */}
                <div className="p-4 rounded-2xl bg-red-50/50 border border-red-100 flex gap-3 text-left">
                  <div className="p-3 bg-red-100 text-red-600 rounded-xl h-11 w-11 flex items-center justify-center flex-shrink-0">
                    <Smartphone size={22} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-gray-800 flex items-center gap-1.5 leading-snug">
                      <span>1️⃣ 아이들 기기에서 "13세 이하..." 오류가 날 때</span>
                      <span className="bg-red-500 text-white text-xxss px-1.5 py-0.5 rounded-md font-black">구글 제한 원인</span>
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed font-semibold mt-1.5">
                      구글 AI 스튜디오의 미리보기 주소는 구글의 개발 주소이므로, <strong className="text-red-700">13세 미만 아동용 계정 및 Google Family Link</strong> 자녀 계정의 접속을 보안상 자동 차단하고 있습니다.
                    </p>
                    <div className="mt-2.5 bg-white/70 border border-red-100 p-2.5 rounded-xl text-xxs sm:text-xs font-bold text-gray-700 space-y-1">
                      <div className="flex items-start gap-1">
                        <span className="text-emerald-500">✔</span>
                        <span><strong>초간단 해결책:</strong> 지안이와 소안이의 스마트폰/아이패드 브라우저(Safari/Chrome)에서 <strong>엄마나 아빠의 구글 계정으로 임시 로그인</strong>해 주시면 즉시 시원하게 해결됩니다!</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Free Public Web Deployment Card */}
                <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex gap-3 text-left">
                  <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl h-11 w-11 flex items-center justify-center flex-shrink-0">
                    <Globe size={22} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-gray-800 flex items-center gap-1.5 leading-snug">
                      <span>2️⃣ 완전히 독립된 자유 웹사이트로 출시하기</span>
                      <span className="bg-emerald-500 text-white text-xxss px-1.5 py-0.5 rounded-md font-black">추천</span>
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed font-semibold mt-1.5">
                      구글 제한을 아예 뛰어넘는 <strong>나만의 무료 홈페이지 주소</strong>를 만들 수 있습니다! 
                    </p>
                    <p className="text-xs text-gray-500 mt-1 leading-normal">
                      앱의 코드를 내려받은 후, <strong className="text-emerald-700">Vercel, Netlify, Cloudflare Pages</strong> 등의 무료 호스팅에 업로드하면 나만의 예쁜 독립 주소(예: <code className="text-emerald-600">jiansoanto.vercel.app</code>)가 만들어지며, 여기서는 구글 로그인 없이 아이들이 무조건 프리패스로 바로 쓸 수 있습니다!
                    </p>
                  </div>
                </div>

                {/* 3. Server Real-time Sync Card */}
                <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 flex gap-3 text-left">
                  <div className="p-3 bg-purple-100 text-purple-600 rounded-xl h-11 w-11 flex items-center justify-center flex-shrink-0">
                    <Wifi size={22} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-gray-800 flex items-center gap-1.5 leading-snug">
                      <span>3️⃣ 진짜 다른 폰/기기끼리 원격 실시간 공유하기</span>
                      <span className="bg-purple-500 text-white text-xxss px-1.5 py-0.5 rounded-md font-black">실제 서버</span>
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed font-semibold mt-1.5">
                      현재는 집안의 같은 컴퓨터나 기기 내부에서만 1초마다 실시간으로 동기화됩니다. 
                      엄마가 부엌에서 미션을 정했을 때 지안이 방 아이패드로 <strong>실시간 자동으로 데이터가 전달</strong>되게 하고 싶으신가요?
                    </p>
                    <div className="mt-2.5 text-purple-700 text-xxs sm:text-xs font-extrabold flex items-center gap-1 bg-white/70 border border-purple-100 p-2 rounded-xl">
                      <span>✨</span>
                      <span>대화창에 <strong>"진짜 데이터베이스(Firebase) 연동해줘!"</strong>라고 명령해 주시면 전세계 어디서든 무선 전송이 되는 데이터베이스 마법을 부려 놓겠습니다!</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Close Button Footer */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => setShowHelp(false)}
                  className="bg-gray-800 hover:bg-gray-950 text-white font-extrabold py-2.5 px-6 rounded-2xl text-xs sm:text-sm cursor-pointer shadow-xs whitespace-nowrap"
                >
                  확인하고 돌아가기 ❤️
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer credit */}
      <div className="mt-12 text-center text-xs sm:text-sm font-bold text-gray-500 bg-white/70 backdrop-blur-sm px-5 py-2.5 rounded-full border border-gray-100 shadow-xs z-10 select-none">
        🎨 최신 무지개 테마 • 미미의 요정 속삭임 • 실시간 온가족 할 일 동기화 탑재 🐾
      </div>
    </div>
  );
}
