"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TheNewUpraceBanner from './TheNewUpraceBanner';

type Project = {
  name: string;
  stakeholder: string;
  category: 'BI' | 'BP' | 'EE';
  status: 'DONE' | 'ONGOING';
  innovation: boolean;
  isKeyProject?: boolean;
  description?: string;
  image?: string;
};

const PROJECTS: Project[] = [
  // Achievement (DONE)
  { name: 'Lễ ký hợp tác chiến lược GreenNode & 7-Eleven', stakeholder: 'PR', category: 'BP', status: 'DONE', innovation: false, description: '• Hỗ trợ Media cho chương trình', },
  { name: 'Lễ ký kết biên bản giữa UIT và VNGGames', stakeholder: 'EB', category: 'BP', status: 'DONE', innovation: false, description: '• Hỗ trợ Media và Event Ops cho chương trình', },
  { name: 'Strategic Leadership Meeting (VNG x Google)', stakeholder: 'EB', category: 'BP', status: 'DONE', innovation: false, description: '• Hỗ trợ Event Ops cho chương trình', },
  { name: 'Qualcomm visit VNG: AI competition announcement', stakeholder: 'EB', category: 'BP', status: 'DONE', innovation: false, description: '• Hỗ trợ Event Ops cho chương trình', },
  { name: 'Đón đoàn Phó Thủ Tướng', stakeholder: 'BIE', category: 'EE', status: 'DONE', innovation: false, description: '• Hỗ trợ Event Ops cho chương trình', },
  { name: 'VNG Field Trip x Qualcomm Vietnam Innovation Challenge 2026', stakeholder: 'EB', category: 'BP', status: 'DONE', innovation: false, description: '• Hỗ trợ Event Ops cho chương trình', },

  // On-Going
  { name: 'VNG Snapshot', stakeholder: 'CC', category: 'BI', status: 'ONGOING', innovation: false, description: '• Series công bố thông tin tài chính định kỳ hàng quý, nửa năm và full năm\n• Hỗ trợ 2 phiên bản ngôn ngữ VI, EN và video social', image: '/images/bie/VNG Snapshot.png' },
  { name: 'HR Learning Track', stakeholder: 'HR', category: 'BI', status: 'ONGOING', innovation: false, description: '• Thiết kế email truyền thông cho Learning Track hằng tháng\n• Giúp giới thiệu chủ đề học tập, định hướng kỹ năng phát triển\n• Khuyến khích nhân viên đăng ký các khóa học phù hợp', image: '/images/bie/HR Learning Track 1.png' },
  { name: 'Saigon AI Hub', stakeholder: 'BIE', category: 'BP', status: 'ONGOING', innovation: false, isKeyProject: true, description: '• Khởi xướng bởi Saigon AI Hub và Qualcomm\n• Vận hành và xây dựng bộ nhận diện thương hiệu mang dấu ấn riêng\n• Ứng dụng AI build website nhanh', image: '/images/bie/Saigon AI Hub.jpg' },
  { name: 'VNG Match Maker 2026', stakeholder: 'HR', category: 'BI', status: 'ONGOING', innovation: false, description: '• Hỗ trợ xây dựng thương hiệu riêng biệt cho chương trình giới thiệu ứng viên ERP\n• Thông qua hệ thống bài viết, email và merchandise quà tặng', image: '/images/bie/VNG Match Maker 2026.png' },
  { name: 'AImpowerYou', stakeholder: 'HR', category: 'BI', status: 'ONGOING', innovation: false, description: '• Thiết kế Key visual và bộ ấn phẩm quà tặng cho chương trình học thuật chuyên môn AI', image: '/images/bie/AImpowerYou.png' },
  { name: 'VNG Career Tour 2026', stakeholder: 'EB', category: 'BP', status: 'ONGOING', innovation: false, description: '• Thiết kế bộ key visual và hệ thống hóa POSM đồng bộ trên các nền tảng social media và offline booth tại 15 trường đại học trải dài khắp Việt Nam\n• Đảm nhiệm vị trí media thường trực', image: '/images/bie/VNG Career Tour 2026.jpg' },
  { name: 'VNG Ironman 140.6', stakeholder: 'BIE', category: 'EE', status: 'ONGOING', innovation: false, isKeyProject: true, description: '• Xây dựng tinh thần thể thao \'Embracing Challenges\' thông qua title VNG Ironman Vietnam\n• Làm việc với các stakeholder, mở không gian triển lãm\n• Build Starter Branding thông qua Trisuit và các hoạt động nội bộ\n• 5,000 Athletes & Participants\n• 05 Activities at booth\n• ~7,000 Booth reach at Expo (VNG)\n• 2,876 Gifts distributed at booth\n• 852 Virtual Challenge participants\n• Communications: 35 posts | 897,867 impressions | 660,417 reach | 45,328 engagement | 16.2% avg. ER\n• PR: 34 articles | 563M media value saved | 100% positive sentiment\n• 03 Partnership touchpoints at UpRace booth', image: '/images/bie/VNG Ironman 140.6.jpg' },
  { name: 'OneVoice AI Challenge 2026', stakeholder: 'BIE', category: 'BP', status: 'ONGOING', innovation: false, isKeyProject: true, description: '• Vận hành và truyền thông cho trung tâm nghiên cứu phối hợp giữa VNG và VNU-HCM\n• Thiết kế bộ nhận diện thương hiệu và quản lý hình ảnh trên các kênh online\n• Tổ chức các buổi ký kết, tham quan với các partner', image: '/images/bie/OneVoice AI Challenge.jpg' },
  { name: 'VNG AGM', stakeholder: 'BIE', category: 'EE', status: 'ONGOING', innovation: false, isKeyProject: true, description: '• AGM is VNG\'s annual event, updating business performance for shareholders.\n• Date & Time: 06 June, 2026\n• Participants: 200-400\n• AGM proposal file\n• Check-in flow and Office revamp\n• Gift production\n• Logistic: MC, interpreter ….\n• Coordination with Agency, AF and IT and LG', image: '/images/bie/VNG AGM.png' },
  { name: 'VNG IR Website', stakeholder: 'CC', category: 'BI', status: 'ONGOING', innovation: false, description: '• Xây dựng website IR\n• 1 trang riêng chứa các tài liệu và công bố về tài chính\n• Bước đầu tiên hoàn thiện hệ thống website VNG', image: '/images/bie/VNG IR Website.png' },
  { name: 'VNG Family Day 2026', stakeholder: 'BIE', category: 'EE', status: 'ONGOING', innovation: false, isKeyProject: true, description: '• VNG Family Day 2026 at two locations (HCM Campus & Hanoi, first CBC self-organized).\n• Key focus: refresh concept, optimize experience journey, and expand audience to all Starters.\n• Hà Nội: 20/06/2026 | ~2,000 participants\n• HCM: 27/06/2026 | 300-400 participants\n• Direction proposal for event\n• Coordination with Procurement\n• Agency pitching\n• Final activity and HR map', image: '/images/bie/VNG Family Day 2026.jpg' },
  { name: 'UpRace 2026', stakeholder: 'BIE', category: 'EE', status: 'ONGOING', innovation: false, isKeyProject: true, description: '• The New UpRace, follow tiến độ làm mới hoàn toàn trên app UpRace\n• Lên kế hoạch sản xuất và tổ chức 2 sự kiện Virtual Race và Super Event\n• Làm mới hoàn toàn trải nghiệm thị giác thông qua bộ nhận diện hoàn toàn mới: Logo, visual, hệ thống website, app, booth', image: '/images/bie/UpRace 2026.jpg' },
  { name: 'DMF 2026', stakeholder: 'AF', category: 'BI', status: 'ONGOING', innovation: false, description: '• Tiếp tục quản lý hệ thống nhận diện của Quỹ\n• Thường xuyên cập nhật hình ảnh trao sinh kế lên các post social và website\n• Thiết kế bộ ấn phẩm nhận diện riêng cho Quỹ', image: '/images/bie/DMF 2026.png' },
  { name: 'GreenNode Clawathon', stakeholder: 'EB', category: 'BI', status: 'ONGOING', innovation: false, description: '• Cung cấp giải pháp thiết kế visual cho sự kiện nội bộ, social và email', image: '/images/bie/GreenNode Clawathon.png' },
  { name: 'VNG University Week', stakeholder: 'EB', category: 'EE', status: 'ONGOING', innovation: false, isKeyProject: true, description: '• Chương trình kết nối sinh viên với VNG thông qua hoạt động tham quan văn phòng\n• Giao lưu và giới thiệu hệ sinh thái sản phẩm, công nghệ, con người của công ty', image: '/images/bie/VNG University Week.jpg' },

  { name: 'Instantia Branding', stakeholder: 'BIE', category: 'BI', status: 'ONGOING', innovation: false, description: '• Thiết kế 2 video giới thiệu sản phẩm cho Instantia\n• Trực quan hóa tính năng Market Matrix và Strategy Builder\n• Tối ưu chuyển động, hình ảnh UI và nhịp dựng theo hướng hiện đại, rõ ràng', image: '/images/bie/Instantia Branding.png' },
  { name: 'VNG Merchandise 2026', stakeholder: 'BIE', category: 'BP', status: 'ONGOING', innovation: false, isKeyProject: true, description: '• Thiết kế mới các ấn phẩm branding ở corporate level\n• Đảm bảo phù hợp cho các sự kiện nội bộ và làm quà tặng đối tác, sinh viên, VIP', image: '/images/bie/VNG Merchandise 2026.JPG' },
  { name: 'ESOP UI Design for HR', stakeholder: 'HR', category: 'BI', status: 'ONGOING', innovation: false, description: '• Thiết kế lại giao diện nhận ESOP của starter.\n• Redesign of the ESOP distribution interface for starters.' },
  { name: 'VNG Office Renovation', stakeholder: 'AF', category: 'BI', status: 'ONGOING', innovation: false, description: '• Phối hợp cùng AF, hệ thống hóa và đồng bộ toàn bộ branding VNG cho các văn phòng toàn cầu.\n• Nâng cấp: Concept tòa nhà, cải tạo lễ tân, thiết kế decal phòng họp, cải tạo biển hiệu và concept trang trí lễ.\n• Partner with AF to systematize and synchronize VNG branding across global offices.' },
];

const STAKEHOLDERS = ['BIE', 'EB', 'CC', 'PR', 'AF', 'HR', 'SMT', 'Other'];
const CATEGORIES = [
  { id: 'BI', label: 'Brand Identity' },
  { id: 'BP', label: 'Brand Experience' },
  { id: 'EE', label: 'Employee Engagement & Events' }
] as const;

export default function BieHighlightedProjects() {
  const [activeCategory, setActiveCategory] = useState<'BI' | 'BP' | 'EE'>('BI');

  const activeCategoryProjectsWithImages = PROJECTS.filter(p => p.category === activeCategory && p.image);
  const activeStakeholdersWithProjects = STAKEHOLDERS.filter(sh => 
    PROJECTS.some(p => p.category === activeCategory && p.stakeholder === sh)
  );

  return (
    <section className="w-full py-12 bg-background border-t-2 border-border">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
      <div className="container mx-auto px-4 md:px-6">

        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight border-none mb-4 text-[var(--t-orange)]">Highlighted Projects</h2>
          <p className="text-muted-foreground text-sm font-medium">Explore key initiatives by category and stakeholder</p>
        </div>

        {/* FOLDER TABS - CATEGORIES */}
        <div className="flex flex-row w-full mb-0 overflow-x-auto no-scrollbar items-end md:px-0">
          {CATEGORIES.map((cat, index) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`
                  relative px-2 md:px-6 py-3 md:py-4 font-black uppercase tracking-wide transition-all duration-300 ease-out
                  rounded-t-[20px] md:rounded-t-[30px]
                  border-x-2 border-t-2 border-b-0 border-border
                  whitespace-nowrap
                  flex items-center justify-center gap-2
                  ${index > 0 ? '-ml-6 md:-ml-8' : ''}
                  ${isActive
                    ? 'flex-[1.5] lg:flex-[1.75] text-base md:text-xl lg:text-2xl bg-gradient-to-r from-[#F05A22] to-[#FF8C42] text-white pt-5 md:pt-6 pb-4 md:pb-5 scale-y-105 origin-bottom'
                    : 'flex-1 hover:flex-[1.15] text-xs md:text-base lg:text-lg bg-secondary text-muted-foreground hover:text-foreground translate-y-[2px]'
                  }
                `}
                style={{
                  zIndex: isActive ? 20 : 10 - index,
                  boxShadow: isActive ? '0 -4px 12px rgba(240,90,34,0.3)' : 'none',
                }}
              >
                <div className="flex items-center gap-1.5 md:gap-2">
                  <span className="truncate">{cat.label}</span>
                  <span className={`px-1.5 py-0.5 md:px-2 md:py-0.5 rounded-full text-[10px] md:text-xs font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-black/10 text-muted-foreground'}`}>
                    {PROJECTS.filter(p => p.category === cat.id).length}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* MAIN FOLDER BODY */}
        <div className="bg-surface border-2 border-border md:rounded-b-3xl md:rounded-tr-3xl rounded-b-xl shadow-[0_8px_30px_rgba(20,24,33,0.06)] flex flex-col relative z-0 overflow-hidden">

          {/* IMAGE BANNER (SLIDER) */}
          {activeCategoryProjectsWithImages.length > 0 && (
            <div className="w-full overflow-hidden border-b-2 border-border bg-[#1A1F3A] py-4 flex items-center">
               <div className="flex w-max animate-marquee space-x-4 px-4 hover:[animation-play-state:paused]">
                  {[...activeCategoryProjectsWithImages, ...activeCategoryProjectsWithImages].map((project, idx) => (
                    <div key={idx} className="h-[140px] w-[240px] shrink-0 border-2 border-white/10 rounded-xl overflow-hidden relative group cursor-pointer bg-white/5 shadow-md">
                      <img src={project.image} alt={project.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                         <span className="text-white text-xs font-bold line-clamp-2">{project.name}</span>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {/* PROJECT LIST VIEW */}
          <div className="flex-1 z-0 relative flex flex-col overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex flex-col"
              >
                {PROJECTS.filter(p => p.category === activeCategory).length > 0 ? (
                  <div className="flex flex-col">
                    {/* Data Rows Grouped by Stakeholder */}
                    {activeStakeholdersWithProjects.map(stakeholder => {
                      const stakeholderProjects = PROJECTS.filter(p => p.category === activeCategory && p.stakeholder === stakeholder);
                      return (
                        <div key={stakeholder} className="grid grid-cols-12 gap-0 items-stretch border-b-2 border-border last:border-b-0 hover:bg-black/5 transition-colors group">
                          {/* Column 1: Merged Stakeholder */}
                          <div className="col-span-12 md:col-span-2 p-4 border-b-2 md:border-b-0 md:border-r-2 border-border flex items-center justify-center bg-secondary/30 group-hover:bg-secondary/50 transition-colors">
                             <span className="font-black text-lg">{stakeholder}</span>
                          </div>
                          {/* Columns 2-4: Projects nested list */}
                          <div className="col-span-12 md:col-span-10 flex flex-col">
                            {stakeholderProjects.map((project, idx) => (
                              <div key={idx} className="grid grid-cols-1 md:grid-cols-10 gap-0 items-stretch border-b-2 border-border last:border-b-0">
                                {/* Column 2: Name */}
                                <div className="md:col-span-4 p-4 border-b-2 md:border-b-0 md:border-r-2 border-border flex items-center">
                                  <div className="font-bold text-base md:text-[15px] flex flex-wrap items-center gap-2">
                                    {project.name}
                                    {project.isKeyProject && (
                                      <span className="bg-[#F05A22] text-white text-[9px] uppercase tracking-wider py-0.5 px-1.5 rounded font-black">KEY</span>
                                    )}
                                  </div>
                                </div>
                                {/* Column 3: Description */}
                                <div className="md:col-span-4 p-4 border-b-2 md:border-b-0 md:border-r-2 border-border flex items-center text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
                                  {project.description || "—"}
                                </div>
                                {/* Column 4: Status */}
                                <div className="md:col-span-2 p-4 flex items-center justify-center">
                                  <div className="flex flex-wrap items-center gap-2 justify-center">
                                    {project.innovation && (
                                      <span className="nb-badge bg-yellow-400 text-black border-yellow-500 py-1 px-3 text-[10px]">
                                        INNOVATION
                                      </span>
                                    )}
                                    <span className={`nb-badge py-1 px-3 text-[10px] ${project.status === 'DONE'
                                      ? '!bg-[#00A65A] !text-white !border-[#00A65A]'
                                      : '!bg-black !text-white !border-black'
                                      }`}>
                                      {project.status}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="w-full flex-1 border-2 border-dashed border-border/20 rounded-2xl flex items-center justify-center bg-secondary/30 min-h-[200px] py-12">
                    <div className="text-muted-foreground font-medium opacity-60 text-lg">No projects found for {CATEGORIES.find(c => c.id === activeCategory)?.label}.</div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* NEW UPRACE BANNER */}
        <TheNewUpraceBanner />

      </div>
    </section>
  );
}
