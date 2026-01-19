'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronLeft, Heart, Sparkles, Scroll } from 'lucide-react';

export default function AboutPage() {
    return (
        <main className="min-h-screen flex flex-col items-center relative py-12 px-4 selection:bg-yellow-500/30 overflow-x-hidden text-yellow-100">
            <div className="bg-luxury-pattern fixed inset-0" />

            {/* Navigation */}
            <Link href="/" className="absolute top-4 left-4 z-50 text-yellow-200 hover:text-white flex items-center gap-2 transition-colors md:top-8 md:left-8 bg-black/20 p-2 rounded-full backdrop-blur-sm">
                <ChevronLeft className="w-6 h-6" />
                <span className="hidden md:inline">Trở về</span>
            </Link>

            <div className="relative z-10 w-full max-w-4xl flex flex-col items-center pt-8 md:pt-16">

                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16 space-y-4"
                >
                    <span className="text-yellow-400/80 text-sm md:text-base font-medium tracking-[0.4em] uppercase block mb-2">Câu Chuyện Của Chúng Tôi</span>
                    <h1 className="text-4xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#FFF7AD] via-[#FFA500] to-[#D2691E] drop-shadow-sm font-serif"
                        style={{ fontFamily: "'Playfair Display', serif" }}>
                        Gìn Giữ Hồn Tết
                    </h1>
                    <div className="w-32 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mt-6 opactity-80" />
                </motion.div>

                {/* Content Blocks */}
                <div className="space-y-12 md:space-y-24 w-full">

                    {/* Mission Section */}
                    <Section delay={0.2} icon={<Scroll className="w-8 h-8 text-yellow-500" />} title="Sứ Mệnh">
                        <p className="text-lg md:text-xl font-serif leading-relaxed text-yellow-100/90">
                            Trong dòng chảy hối hả của cuộc sống hiện đại, những nét đẹp văn hóa truyền thống đôi khi bị lãng quên.
                            <strong className="text-yellow-300"> Gieo Quẻ 2026</strong> ra đời với mong muốn tái hiện không khí Tết xưa qua lăng kính công nghệ số.
                            Chúng tôi tin rằng, dù ở bất cứ đâu, chỉ cần chạm tay vào màn hình, bạn vẫn có thể cảm nhận được sự hồi hộp của việc xin xâm,
                            niềm vui khi nhận lì xì đỏ thắm.
                        </p>
                    </Section>

                    {/* Values Section */}
                    <Section delay={0.4} icon={<Heart className="w-8 h-8 text-red-500" />} title="Giá Trị Cốt Lõi" align="right">
                        <p className="text-lg md:text-xl font-serif leading-relaxed text-yellow-100/90">
                            Chúng tôi đặt <strong className="text-yellow-300">Tâm</strong> vào từng nét thiết kế, từng câu quẻ.
                            Mỗi bao lì xì không chỉ là vật chất, mà là gói trọn lời chúc bình an.
                            Mỗi quẻ xăm không phải mê tín, mà là lời khuyên răn, định hướng tích cực cho năm mới.
                            Sự kết hợp giữa <span className="italic text-yellow-200">Truyền thống</span> và <span className="italic text-yellow-200">Hiện đại</span> là kim chỉ nam của chúng tôi.
                        </p>
                    </Section>

                    {/* Team/Credits Section */}
                    <Section delay={0.6} icon={<Sparkles className="w-8 h-8 text-emerald-400" />} title="Đội Ngũ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
                            <div className="bg-white/5 p-6 rounded-xl border border-yellow-500/20 backdrop-blur-sm hover:bg-white/10 transition">
                                <h3 className="text-2xl font-bold text-yellow-300 mb-2 font-serif">Sáng Tạo Nội Dung</h3>
                                <p className="opacity-80">Nghiên cứu văn hóa, sưu tầm ca dao tục ngữ và biên soạn lời chúc.</p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-xl border border-yellow-500/20 backdrop-blur-sm hover:bg-white/10 transition">
                                <h3 className="text-2xl font-bold text-yellow-300 mb-2 font-serif">Nghệ Thuật & Thiết Kế</h3>
                                <p className="opacity-80">Thổi hồn vào từng hình ảnh, màu sắc mang đậm dấu ấn Tết cổ truyền.</p>
                            </div>
                        </div>
                    </Section>

                </div>

                {/* Footer / CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-20 md:mt-32 text-center pb-20"
                >
                    <p className="text-yellow-200/60 text-sm tracking-widest uppercase mb-6">Chào Xuân 2026</p>
                    <Link href="/" className="inline-block px-10 py-4 bg-gradient-to-r from-[#b45309] to-[#d97706] text-white font-bold rounded-full shadow-[0_0_20px_rgba(234,179,8,0.4)] hover:shadow-[0_0_30px_rgba(234,179,8,0.6)] hover:scale-105 transition transform uppercase tracking-wider">
                        Gieo Quẻ Ngay
                    </Link>
                </motion.div>

            </div>
        </main>
    );
}

function Section({ children, delay, icon, title, align = 'left' }: { children: React.ReactNode, delay: number, icon: React.ReactNode, title: string, align?: 'left' | 'right' }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: align === 'left' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay }}
            viewport={{ once: true, margin: "-100px" }}
            className={`flex flex-col gap-4 ${align === 'right' ? 'md:items-end md:text-right' : 'md:items-start md:text-left'} items-center text-center`}
        >
            <div className="flex items-center gap-3 mb-2">
                {align === 'right' && <h2 className="text-3xl md:text-5xl font-bold text-[#b45309] font-serif text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500">{title}</h2>}
                <div className="p-3 bg-black/30 rounded-full border border-yellow-500/30 backdrop-blur-md shadow-inner">
                    {icon}
                </div>
                {align === 'left' && <h2 className="text-3xl md:text-5xl font-bold text-[#b45309] font-serif text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500">{title}</h2>}
            </div>
            {children}
            <div className={`w-24 h-[1px] bg-white/20 mt-4 ${align === 'right' ? 'mr-auto md:ml-auto md:mr-0' : 'ml-auto md:mr-auto md:ml-0'}`} />
        </motion.div>
    );
}
