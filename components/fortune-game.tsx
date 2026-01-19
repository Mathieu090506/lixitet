'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface Fortune {
  id: number;
  title: string;
  type: 'Đại Cát' | 'Bình An';
  item: string;
  advice: string;
  day: string;
  analysis: string;
}

const FORTUNE_DATA: Fortune[] = [
  // 12 QUẺ ĐẠI CÁT
  {
    id: 1,
    title: 'Đại Cát Khai Vận',
    type: 'Đại Cát',
    item: 'Vật tròn, ánh kim',
    advice: 'Chủ động mở đầu, thời không chờ người.',
    day: 'Ngày mở vận, thích hợp khởi sự và quyết định quan trọng.',
    analysis: 'Năng lượng khởi đầu mạnh. Càng chần chừ càng phí vận, càng làm sớm càng lợi.'
  },
  {
    id: 2,
    title: 'Thiên Thời Đắc Lộc',
    type: 'Đại Cát',
    item: 'Đồng xu, ví gọn gàng',
    advice: 'Nhận diện đúng thời điểm, chốt khi còn nóng.',
    day: 'Ngày sinh lộc, thuận cho tài chính và ký kết.',
    analysis: 'Thời thế đứng về phía bạn. Không cần ép, chỉ cần đúng lúc.'
  },
  {
    id: 3,
    title: 'Long Vân Tụ Hội',
    type: 'Đại Cát',
    item: 'Bút viết, sổ tay',
    advice: 'Rõ mục tiêu, nói đúng người.',
    day: 'Ngày gặp nhân duyên tốt cho đường dài.',
    analysis: 'Con người là chìa khóa. Một cuộc gặp có thể mở ra hướng mới.'
  },
  {
    id: 4,
    title: 'Nhất Tiễn Song Thành',
    type: 'Đại Cát',
    item: 'Hai vật đồng bộ',
    advice: 'Tư duy đa chiều, tối ưu một lần làm.',
    day: 'Ngày hiệu suất cao, dễ đạt kết quả kép.',
    analysis: 'Làm đúng cách sẽ tiết kiệm công sức và nhân đôi kết quả.'
  },
  {
    id: 5,
    title: 'Phúc Lộc Song Toàn',
    type: 'Đại Cát',
    item: 'Đá sáng màu',
    advice: 'Biết điểm dừng để giữ vận bền.',
    day: 'Ngày hài hòa, mọi việc vào guồng ổn định.',
    analysis: 'Không cần hơn thua. Giữ sự cân bằng là giữ được phúc.'
  },
  {
    id: 6,
    title: 'Quý Nhân Hiển Lộ',
    type: 'Đại Cát',
    item: 'Danh bạ, thiết bị liên lạc gọn gàng',
    advice: 'Chủ động kết nối, đừng bỏ lỡ tín hiệu.',
    day: 'Ngày được hỗ trợ đúng lúc, nên mở lời.',
    analysis: 'Sự giúp đỡ đến từ nơi bạn ít ngờ nhất. Mở lòng là mở vận.'
  },
  {
    id: 7,
    title: 'Thế Mạnh Đang Lên',
    type: 'Đại Cát',
    item: 'Đồng hồ đeo tay',
    advice: 'Duy trì nhịp độ, tránh tăng tốc đột ngột.',
    day: 'Ngày đà vận tăng, chỉ cần giữ thế là thắng.',
    analysis: 'Bạn đang ở thế trên. Sai lầm lớn nhất lúc này là nóng vội.'
  },
  {
    id: 8,
    title: 'Tâm Sáng Vận Thông',
    type: 'Đại Cát',
    item: 'Thạch anh trắng',
    advice: 'Quyết đoán dựa trên lý trí.',
    day: 'Ngày đầu óc minh mẫn, phù hợp đưa ra lựa chọn lớn.',
    analysis: 'Khi tâm rõ, đường tự thông. Tin vào sự tỉnh táo của mình.'
  },
  {
    id: 9,
    title: 'Mưu Sự Tất Thành',
    type: 'Đại Cát',
    item: 'Bản kế hoạch rõ ràng',
    advice: 'Bám sát trình tự đã định.',
    day: 'Ngày thuận cho triển khai chiến lược.',
    analysis: 'Quẻ của người đã chuẩn bị kỹ. Làm theo kế hoạch sẽ thắng.'
  },
  {
    id: 10,
    title: 'Thừa Thế Tiến Công',
    type: 'Đại Cát',
    item: 'Giày dép gọn gàng',
    advice: 'Khi thế đã lên, không nên chần chừ.',
    day: 'Ngày hành động mạnh, kết quả rõ rệt.',
    analysis: 'Thế đã đủ, chỉ thiếu bước chân. Hành động là chìa khóa.'
  },
  {
    id: 11,
    title: 'Hữu Danh Hữu Lộc',
    type: 'Đại Cát',
    item: 'Trang phục sáng, chỉnh tề',
    advice: 'Tự tin thể hiện giá trị bản thân.',
    day: 'Ngày dễ được công nhận và ghi điểm.',
    analysis: 'Danh đến trước, lộc theo sau. Đừng giấu năng lực.'
  },
  {
    id: 12,
    title: 'Kết Cục Viên Mãn',
    type: 'Đại Cát',
    item: 'Đồ vật gắn bó lâu năm',
    advice: 'Hoàn tất trọn vẹn trước khi mở việc mới.',
    day: 'Ngày chốt hạ đẹp, phù hợp tổng kết.',
    analysis: 'Khép lại đúng cách sẽ mở ra vòng mới thuận lợi hơn.'
  },
  // 8 QUẺ BÌNH/ TRUNG
  {
    id: 13,
    title: 'Tĩnh Trung Hữu Cát',
    type: 'Bình An',
    item: 'Trà ấm',
    advice: 'Giữ tâm ổn định.',
    day: 'Ngày yên, thích hợp xử lý việc nhẹ.',
    analysis: 'Không bứt phá nhưng an toàn. Yên là lợi.'
  },
  {
    id: 14,
    title: 'Chờ Gió Nổi',
    type: 'Bình An',
    item: 'Vật nhỏ, gọn nhẹ',
    advice: 'Quan sát thay vì thúc ép.',
    day: 'Ngày chưa nên hành động lớn.',
    analysis: 'Thời chưa tới. Kiên nhẫn lúc này là khôn ngoan.'
  },
  {
    id: 15,
    title: 'Tiểu Trở Không Ngại',
    type: 'Bình An',
    item: 'Vật dự phòng',
    advice: 'Xử lý sớm những vướng nhỏ.',
    day: 'Ngày có cản nhẹ, không ảnh hưởng toàn cục.',
    analysis: 'Trục trặc nhỏ để nhắc bạn cẩn thận hơn.'
  },
  {
    id: 16,
    title: 'Lui Một Bước',
    type: 'Bình An',
    item: 'Giày thoải mái',
    advice: 'Lùi chiến thuật để giữ thế.',
    day: 'Ngày tránh đối đầu, ưu tiên an toàn.',
    analysis: 'Lùi không phải thua, mà là giữ lực.'
  },
  {
    id: 17,
    title: 'Giữ Thế An',
    type: 'Bình An',
    item: 'Ví gọn gàng',
    advice: 'Duy trì trạng thái hiện tại.',
    day: 'Ngày ổn định, không cần thay đổi lớn.',
    analysis: 'Đừng sửa cái đang tốt. Ổn định là ưu thế.'
  },
  {
    id: 18,
    title: 'Xem Lại Đường Đi',
    type: 'Bình An',
    item: 'Ghi chú, checklist',
    advice: 'Soát lại chi tiết trước khi tiếp tục.',
    day: 'Ngày phù hợp rà soát, chỉnh sửa.',
    analysis: 'Không sai hướng, chỉ cần chỉnh lại nhịp.'
  },
  {
    id: 19,
    title: 'Chậm Mà Chắc',
    type: 'Bình An',
    item: 'Đồng hồ để bàn',
    advice: 'Tập trung từng việc một.',
    day: 'Ngày tiến chậm nhưng chắc chắn.',
    analysis: 'Vội dễ hỏng. Chậm hôm nay để bền ngày mai.'
  },
  {
    id: 20,
    title: 'Tâm Bình Vận Bình',
    type: 'Bình An',
    item: 'Vật gỗ, mộc',
    advice: 'Nghỉ ngơi để hồi năng lượng.',
    day: 'Ngày dưỡng sức, không nên ép tiến độ.',
    analysis: 'Vận theo tâm. Tâm ổn thì mọi thứ tự yên.'
  },
];

export default function FortuneGame() {
  const [gameState, setGameState] = useState<'idle' | 'shaking' | 'result'>('idle');
  const [fortune, setFortune] = useState<Fortune | null>(null);
  // Advanced Audio Synthesis for "Xóc Quẻ" and "Pháo Hoa"
  const audioCtxRef = useRef<AudioContext | null>(null);
  const shakeOscillators = useRef<AudioScheduledSourceNode[]>([]);

  const initAudioContext = () => {
    if (!audioCtxRef.current) {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContext) {
        audioCtxRef.current = new AudioContext();
      }
    }
    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  const stopShakeSound = () => {
    shakeOscillators.current.forEach(node => {
      try { node.stop(); } catch (e) { }
    });
    shakeOscillators.current = [];
    // Do not close context, keep it for reveal
  };

  const playShakeSound = () => {
    const ctx = initAudioContext();
    if (!ctx) return;

    // Clear previous sounds to avoid buildup
    stopShakeSound();

    const playWoodClick = (time: number) => {
      // CLEAR WOOD SOUND: Low, resonant, hollow
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // Noise source for texture
      const bufferSize = ctx.sampleRate * 0.05;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      // Filter: Lower frequency for "heavier" wood
      filter.type = 'bandpass';
      filter.frequency.value = 600 + (Math.random() * 200); // 600-800Hz = Bamboo/Wood body
      filter.Q.value = 4; // High Q = ringing hollow sound

      // Envelope: Fast attack, fast decay
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.6, time + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.01, time + 0.08); // Slightly longer body

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start(time);
      noise.stop(time + 0.1);
      shakeOscillators.current.push(noise);
    };

    const startTime = ctx.currentTime;
    // Rhythmic yet slightly chaotic pattern
    for (let i = 0; i < 16; i++) {
      playWoodClick(startTime + (i * 0.25) + (Math.random() * 0.03));
      // Occasional secondary click (sticks hitting each other)
      if (Math.random() > 0.6) {
        playWoodClick(startTime + (i * 0.25) + 0.04);
      }
    }
  };

  const playRevealSound = () => {
    const ctx = initAudioContext();
    if (!ctx) return;

    const t = ctx.currentTime;

    // DIVINE BELL SOUND (Deep & Long)
    const partials = [
      { ratio: 1.0, gain: 0.8, decay: 6.0 }, // Fundamental - Long sustain
      { ratio: 2.0, gain: 0.4, decay: 5.0 }, // Octave
      { ratio: 3.0, gain: 0.3, decay: 4.0 }, // Fifth
      { ratio: 4.2, gain: 0.2, decay: 3.0 }, // High harmonic
      { ratio: 5.8, gain: 0.1, decay: 2.0 }  // Shimmer
    ];

    const baseFreq = 220; // A3 - Deeper pitch

    partials.forEach(p => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * p.ratio, t);

      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(p.gain, t + 0.05); // Slower attack for heavy bell
      gain.gain.exponentialRampToValueAtTime(0.001, t + p.decay);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + p.decay + 0.1);
    });
  };

  const handleShake = () => {
    if (gameState !== 'idle') return;

    setGameState('shaking');
    playShakeSound();

    // Shake for 4 seconds then reveal
    setTimeout(() => {
      stopShakeSound();
      playRevealSound(); // <--- Firework sound here

      const randomFortune = FORTUNE_DATA[Math.floor(Math.random() * FORTUNE_DATA.length)];
      setFortune(randomFortune);
      setGameState('result');

      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ef4444', '#eab308', '#ffffff']
      });
    }, 4000);
  };

  const resetGame = () => {
    setGameState('idle');
    setFortune(null);
  };

  return (
    <div className="relative w-full min-h-[600px] flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        {gameState !== 'result' ? (
          <motion.div
            key="box-container"
            exit={{ opacity: 0, scale: 0.9, y: 50, transition: { duration: 0.5 } }}
            className="absolute bottom-0 w-full flex flex-col items-center justify-end z-10 pb-4"
          >
            <motion.div
              className="cursor-pointer relative z-20"
              onClick={handleShake}
              animate={gameState === 'shaking' ? {
                x: [-5, 5, -5, 5, -5, 5, -5, 5, 0],
                y: [0, -5, 0, -5, 0, -5, 0, 0, 0],
                rotate: [-2, 2, -2, 2, -2, 2, -1, 1, 0],
              } : {
                y: [0, -15, 0],
              }}
              transition={{
                duration: gameState === 'shaking' ? 0.5 : 4,
                repeat: gameState === 'shaking' ? 7 : Infinity,
                repeatType: gameState === 'shaking' ? "loop" : "reverse",
                ease: "easeInOut"
              }}
            >
              <div className="relative w-full h-[500px] flex items-end justify-center pb-8">
                {/* Spotlight Base */}
                <div className="absolute bottom-0 w-64 h-8 bg-black/40 blur-xl rounded-[100%]" />
                <div className="absolute bottom-0 w-64 h-8 bg-black/40 blur-xl rounded-[100%]" />

                <img
                  src="/hop.png"
                  alt="Hộp quẻ"
                  className="relative z-50 object-contain h-full w-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                />
              </div>
            </motion.div>

            {/* Text Message */}
            <div className="h-24 flex items-center justify-center -mt-4 z-20 px-4">
              <AnimatePresence mode="wait">
                {gameState === 'idle' && (
                  <motion.p
                    key="idle-text"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-2xl md:text-4xl text-yellow-300 font-bold font-serif italic text-center drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]"
                  >
                    &quot;Quẻ không quyết định bạn. Quẻ chỉ soi đường.&quot;
                  </motion.p>
                )}
                {gameState === 'shaking' && (
                  <motion.p
                    key="shaking-text"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-2xl md:text-4xl text-yellow-300 font-bold font-serif italic text-center drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]"
                  >
                    &quot;Quẻ đến khi bạn sẵn sàng.&quot;
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center gap-0 z-50 fixed inset-0 bg-black/60 p-4 overflow-y-auto"
          >
            {/* The Fortune Card Image - Larger version */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0, y: 100 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="relative w-64 md:w-80 aspect-[1/2] rounded-xl overflow-hidden drop-shadow-2xl flex-shrink-0 -mb-12"
            >
              <img
                src="/que2.svg"
                alt="Kết quả chiêm quẻ"
                className="w-full h-full object-contain"
              />
            </motion.div>

            {/* The Wish Message - Royal Scroll/Red Envelope Theme */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="w-full max-w-lg relative"
            >
              {/* Decorative scroll header */}
              <div className="h-6 w-full bg-[#8b4513] rounded-t-lg flex items-center justify-center border-b-2 border-gold-DEFAULT">
                <div className="h-1.5 w-20 bg-black/30 rounded-full" />
              </div>

              <div className={`w-full bg-[#fffbf0] border-x-4 border-[#a52a2a] p-6 shadow-2xl text-center relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-500 via-transparent to-transparent" />

                <div className="mb-2 text-red-600 flex justify-center gap-4 text-sm">
                  <span className="animate-spin-slow">🌸</span>
                  <span className="font-bold uppercase tracking-widest">{fortune?.type}</span>
                  <span className="animate-spin-slow">🌸</span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold mb-4 font-serif text-red-800 uppercase border-b border-red-200 pb-2">
                  {fortune?.title}
                </h3>

                <div className="space-y-3 text-left">
                  <div className="bg-red-50 p-2 rounded-lg border border-red-100">
                    <p className="font-bold text-red-800 text-sm mb-1">Vật phẩm may mắn:</p>
                    <p className="text-gray-800 italic">{fortune?.item}</p>
                  </div>

                  <div className="bg-yellow-50 p-2 rounded-lg border border-yellow-100">
                    <p className="font-bold text-yellow-800 text-sm mb-1">Lời khuyên:</p>
                    <p className="text-gray-800">{fortune?.advice}</p>
                  </div>

                  <div className="bg-green-50 p-2 rounded-lg border border-green-100">
                    <p className="font-bold text-green-800 text-sm mb-1">Ngày tốt:</p>
                    <p className="text-gray-800">{fortune?.day}</p>
                  </div>

                  <div className="p-2">
                    <p className="font-bold text-brown-text text-sm mb-1">Luận giải:</p>
                    <p className="text-brown-text font-serif leading-relaxed">{fortune?.analysis}</p>
                  </div>
                </div>

                {/* Stamp */}
                <div className="absolute bottom-2 right-2 w-16 h-16 border-2 border-red-500 rounded-full flex items-center justify-center opacity-20 rotate-[-12deg] pointer-events-none">
                  <span className="text-red-500 text-xs font-bold uppercase">Thượng Lộ</span>
                </div>
              </div>

              {/* Decorative scroll footer */}
              <div className="h-6 w-full bg-[#8b4513] rounded-b-lg flex items-center justify-center border-t-2 border-gold-DEFAULT">
                <div className="h-1.5 w-20 bg-black/30 rounded-full" />
              </div>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onClick={resetGame}
              className="mt-2 px-8 py-3 bg-red-600 hover:bg-red-700 text-white border-2 border-yellow-400 rounded-full font-bold uppercase tracking-widest shadow-lg transition-all transform hover:scale-105 mb-8"
            >
              Gieo Lại
            </motion.button>
          </motion.div>

        )
        }
      </AnimatePresence >
    </div >
  );
}
