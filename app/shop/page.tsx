'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ChevronLeft, X } from 'lucide-react';

interface Envelope {
    id: number;
    name: string;
    image: string; // Path to image
    theme: string;
    color: string; // Keep for back face background
    meaning: string;
    price: string;
    design: string;
}

const ENVELOPES: Envelope[] = [
    {
        id: 1,
        name: "Ngũ Phúc Lâm Môn",
        theme: "Phúc",
        image: "/lixi/1.jpg",
        color: "bg-red-700",
        meaning: "Biểu tượng cho may mắn, hạnh phúc viên mãn. Dành tặng ông bà, cha mẹ với lời chúc gia đạo bình an, con cháu sum vầy.",
        price: "25.000đ / xấp 5 cái",
        design: "Họa tiết Dơi ngậm tiền vàng (Phúc thử) trên nền giấy điệp đỏ thắm."
    },
    {
        id: 2,
        name: "Tấn Tài Tấn Lộc",
        theme: "Lộc",
        image: "/lixi/2.jpg",
        color: "bg-emerald-700",
        meaning: "Cầu mong tài lộc, sự nghiệp thăng tiến. Thích hợp tặng đối tác, đồng nghiệp hoặc người kinh doanh.",
        price: "25.000đ / xấp 5 cái",
        design: "Hình ảnh Hươu vàng (Lộc) và đồng xu cổ, mang sắc xanh ngọc bích quý phái."
    },
    {
        id: 3,
        name: "Vạn Thọ Vô Cương",
        theme: "Thọ",
        image: "/lixi/3.jpg",
        color: "bg-yellow-700",
        meaning: "Lời chúc sức khỏe, trường thọ. Món quà ý nghĩa nhất dành cho bậc cao niên trong gia đình.",
        price: "25.000đ / xấp 5 cái",
        design: "Họa tiết Trái Đào Tiên và chim Hạc (Tùng Hạc Diên Niên) trên nền vàng hoàng gia."
    },
    {
        id: 4,
        name: "Đắc Ý Bình An",
        theme: "An",
        image: "/lixi/4.jpg",
        color: "bg-blue-800",
        meaning: "Mong cầu một năm mới tâm an, vạn sự thuận hòa, không sóng gió. Dành tặng bạn bè thân hữu.",
        price: "25.000đ / xấp 5 cái",
        design: "Hoa Sen nở rộ trên mặt nước tĩnh lặng, tượng trưng cho sự thanh tịnh và an nhiên."
    },
    {
        id: 5,
        name: "Khang Kiện Cát Tường",
        theme: "Khang",
        image: "/lixi/5.jpg",
        color: "bg-orange-700",
        meaning: "Chúc sức khỏe dồi dào, sinh lực tràn trề. Phù hợp cho trẻ nhỏ hay người đang cần hồi phục sức khỏe.",
        price: "25.000đ / xấp 5 cái",
        design: "Hình ảnh cá Chép vượt vũ môn hóa Rồng, thể hiện sức sống mãnh liệt."
    }
];

export default function ShopPage() {
    const [selectedEnvelope, setSelectedEnvelope] = useState<Envelope | null>(null);

    return (
        <main className="min-h-screen flex flex-col items-center relative py-6 md:py-12 px-2 md:px-4 selection:bg-yellow-500/30">
            <div className="bg-luxury-pattern fixed inset-0" />

            {/* Back Button */}
            <Link href="/" className="absolute top-4 left-4 z-50 text-yellow-200 hover:text-white flex items-center gap-2 transition-colors md:top-8 md:left-8 bg-black/20 p-2 rounded-full backdrop-blur-sm">
                <ChevronLeft className="w-6 h-6" />
                <span className="hidden md:inline">Trở về</span>
            </Link>

            <div className="relative z-10 w-full max-w-7xl flex flex-col items-center pt-10">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#FFF7AD] via-[#FFA500] to-[#D2691E] drop-shadow-sm font-serif mb-2 text-center uppercase"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    Lì Xì 2026
                </motion.h1>
                <p className="text-yellow-100/80 mb-8 md:mb-12 font-light tracking-widest uppercase text-xs md:text-sm text-center px-4">Trao Gửi Tâm Tình - Gói Trọn Yêu Thương</p>

                {/* Envelope Grid - Added padding bottom for scroll */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-8 w-full max-w-[1400px] justify-items-center perspective-1000 px-2 pb-40">
                    {ENVELOPES.map((env, index) => (
                        <EnvelopeCard key={env.id} envelope={env} index={index} onClick={() => setSelectedEnvelope(env)} />
                    ))}
                </div>
            </div>

            {/* Detail Modal */}
            <AnimatePresence>
                {selectedEnvelope && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedEnvelope(null)}
                        className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-4 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-[#fffbf0] w-full max-w-[90vw] md:max-w-4xl max-h-[90vh] rounded-xl overflow-hidden shadow-2xl border-2 md:border-4 border-[#b45309] relative flex flex-col md:flex-row my-auto overflow-y-auto md:overflow-visible"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedEnvelope(null)}
                                className="absolute top-2 right-2 text-red-800 hover:bg-black/10 rounded-full z-50 p-2 transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            {/* Image Side */}
                            <div className="w-full md:w-5/12 bg-black/5 flex items-center justify-center relative min-h-[300px] md:min-h-full">
                                <img
                                    src={selectedEnvelope.image}
                                    alt={selectedEnvelope.name}
                                    className="w-full h-full object-cover absolute inset-0 md:relative"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = 'https://placehold.co/400x600/darkred/gold?text=' + selectedEnvelope.theme;
                                    }}
                                />
                            </div>

                            {/* Content Side */}
                            <div className="w-full md:w-7/12 p-5 md:p-10 flex flex-col justify-center text-left bg-white relative">
                                <h3 className="text-2xl md:text-3xl font-bold text-[#b45309] font-serif mb-2">{selectedEnvelope.name}</h3>
                                <div className="w-16 h-1 bg-yellow-500 mb-6" />

                                <div className="space-y-4 md:space-y-6 text-gray-800">
                                    <div>
                                        <strong className="text-[#991b1b] flex items-center gap-2 uppercase text-xs font-bold tracking-wider mb-2">
                                            <span>✨</span> Ý Nghĩa
                                        </strong>
                                        <p className="font-serif text-base md:text-lg leading-relaxed text-gray-700">{selectedEnvelope.meaning}</p>
                                    </div>

                                    <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                                        <strong className="text-[#991b1b] block uppercase text-xs tracking-wider mb-1 opacity-70">Thiết kế</strong>
                                        <p className="text-sm text-gray-600">{selectedEnvelope.design}</p>
                                    </div>

                                    <div className="pt-6 mt-2 border-t border-dashed border-red-200 flex flex-col md:flex-row items-center justify-between gap-4">
                                        <div className="flex flex-col">
                                            <span className="text-xs text-gray-500 uppercase font-bold">Giá bán</span>
                                            <span className="text-2xl md:text-3xl font-bold text-red-600">{selectedEnvelope.price}</span>
                                        </div>
                                        <button className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-red-700 to-red-600 text-white rounded-xl hover:from-red-800 hover:to-red-700 transition shadow-lg font-bold uppercase text-sm tracking-wider transform active:scale-95">
                                            Đặt Mua Ngay
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}

function EnvelopeCard({ envelope, index, onClick }: { envelope: Envelope, index: number, onClick: () => void }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group w-full aspect-[2/3.5] cursor-pointer relative preserve-3d"
            style={{ perspective: "1000px" }}
            onClick={onClick}
        >
            <motion.div
                className="relative w-full h-full transition-transform duration-500 transform-style-3d group-hover:-translate-y-2 group-active:scale-95"
            >
                {/* Front Face - Image */}
                <div className={`absolute inset-0 rounded-lg shadow-lg overflow-hidden border border-yellow-400/30 backface-hidden bg-black/20`}>
                    <img
                        src={envelope.image}
                        alt={envelope.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://placehold.co/300x500/800000/gold?text=' + envelope.theme;
                        }}
                    />
                </div>

                {/* Back Face - Info (flipped) */}
                <div className={`absolute inset-0 ${envelope.color} rounded-lg shadow-2xl backface-hidden rotate-y-180 flex flex-col items-center justify-center p-4 border-2 border-yellow-400/50`}>
                    <div className="w-full h-full border border-yellow-300/30 absolute inset-2 rounded pointer-events-none" />
                    <span className="text-3xl font-black text-yellow-300 font-serif mb-2">{envelope.theme}</span>
                    <p className="text-yellow-50/80 text-center text-xs line-clamp-6">{envelope.meaning}</p>
                    <button className="mt-2 px-3 py-1 bg-white/20 rounded-full text-[10px] text-yellow-100 uppercase font-bold">
                        Xem chi tiết
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}
