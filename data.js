/**
 * ============================================================================
 * FILE DỮ LIỆU CÁ NHÂN (MOCK DATA) — BÙI ANH MINH
 * ============================================================================
 * Bạn chỉ cần chỉnh sửa các thông tin trong file này để cập nhật toàn bộ website
 * mà không cần đụng vào HTML hay CSS.
 */

window.SITE_DATA = {
  profile: {
    name: "Bùi Anh Minh",
    initials: "BM",
    location: {
      vi: "TP. Hồ Chí Minh, Việt Nam",
      en: "Ho Chi Minh City, Vietnam"
    },
    availability: {
      vi: "Sẵn sàng cho các dự án & cơ hội mới",
      en: "Open to new projects & collaborations"
    },
    email: "hello@buianhminh.dev", // Giả lập — thay bằng email thật của bạn
    phone: "+84 900 123 456",       // Giả lập
    socials: [
      { label: "LinkedIn", value: "linkedin.com/in/buianhminh", url: "https://linkedin.com" },
      { label: "GitHub", value: "github.com/buianhminh", url: "https://github.com" },
      { label: "Facebook", value: "fb.com/buianhminh", url: "https://facebook.com" }
    ]
  },

  i18n: {
    vi: {
      nav: {
        hello: "Giới thiệu",
        journey: "Hành trình",
        projects: "Dự án",
        corner: "Góc nhỏ",
        contact: "Liên hệ"
      },
      hero: {
        greeting: "Xin chào, mình là",
        role: "Product Builder • Project Leader • Creative Technologist",
        bio: "Mình đam mê kết nối công nghệ, thiết kế trải nghiệm và quản lý dự án để tạo ra những sản phẩm số và chương trình cộng đồng có giá trị thực tiễn, chỉn chu đến từng chi tiết.",
        ctaPrimary: "Khám phá dự án",
        ctaSecondary: "Kết nối với mình",
        portraitNote: "Góc làm việc & sáng tạo"
      },
      stats: [
        { value: "4+", label: "Năm kinh nghiệm" },
        { value: "35+", label: "Dự án & Chiến dịch" },
        { value: "80K+", label: "Người dùng & Tham gia" },
        { value: "15+", label: "Đối tác đồng hành" }
      ],
      journey: {
        eyebrow: "Hành trình",
        title: "Những cột mốc đáng nhớ",
        subtitle: "Từ giảng đường đại học đến vai trò điều phối dự án và xây dựng sản phẩm — mỗi trải nghiệm đều giúp mình hoàn thiện tư duy hệ thống và sự thấu cảm.",
        skillsTitle: "Kỹ năng & Công cụ",
        timeline: [
          {
            period: "2024 — Hiện tại",
            org: "NovaLab Studio (Giả lập)",
            title: "Project Lead & Product Strategist",
            desc: "Điều phối đội ngũ đa chức năng (Design, Tech, Content) phát triển các sản phẩm web tương tác và chiến dịch trải nghiệm thương hiệu cho hơn 10 khách hàng doanh nghiệp."
          },
          {
            period: "2022 — 2024",
            org: "TechCommunity VN (Giả lập)",
            title: "Event & Community Coordinator",
            desc: "Lên ý tưởng, lập kế hoạch và vận hành hơn 20 sự kiện công nghệ, hackathon và workshop quy mô từ 200 đến 3.000 người tham dự."
          },
          {
            period: "2021 — 2022",
            org: "FPT / Đại học Công nghệ (Giả lập)",
            title: "Trưởng ban Truyền thông & Sự kiện CLB",
            desc: "Dẫn dắt nhóm 25 thành viên tổ chức chuỗi chương trình định hướng tân sinh viên, cuộc thi học thuật và các hoạt động thiện nguyện."
          },
          {
            period: "2019 — 2023",
            org: "Đại học Bách Khoa / Kinh tế (Giả lập)",
            title: "Cử nhân Công nghệ Thông tin & Kinh doanh số",
            desc: "Tốt nghiệp loại Giỏi. Tập trung nghiên cứu về Trải nghiệm người dùng (UX), Quản trị dự án Agile và Phát triển ứng dụng web."
          }
        ],
        skillGroups: [
          {
            title: "Quản lý & Chiến lược",
            items: ["Quản trị dự án (Agile/Scrum)", "Lập kế hoạch sự kiện", "Product Thinking", "Xây dựng cộng đồng", "Điều phối đội ngũ"]
          },
          {
            title: "Thiết kế & Công nghệ",
            items: ["UI/UX Design", "Figma", "HTML / CSS / JS", "Notion & Linear", "AI Workflow"]
          },
          {
            title: "Ngôn ngữ",
            items: ["Tiếng Việt (Bản ngữ)", "Tiếng Anh (IELTS 7.5 - Giả lập)"]
          }
        ]
      },
      projects: {
        eyebrow: "Dự án tiêu biểu",
        title: "Những sản phẩm & chương trình đã thực hiện",
        subtitle: "Một vài dự án nổi bật trong hành trình làm sản phẩm, tổ chức sự kiện và sáng tạo nội dung (dữ liệu giả lập để bạn dễ dàng thay thế).",
        filters: [
          { id: "all", label: "Tất cả" },
          { id: "product", label: "Sản phẩm số" },
          { id: "event", label: "Sự kiện & Cộng đồng" },
          { id: "design", label: "Thiết kế & Sáng tạo" }
        ],
        viewDetail: "Xem chi tiết →",
        modalLabels: {
          role: "Vai trò",
          impact: "Kết quả đạt được",
          tools: "Công cụ & Kỹ năng"
        },
        items: [
          {
            id: "proj-1",
            category: "product",
            categoryLabel: "Sản phẩm số",
            year: "2025",
            icon: "🧭",
            gradient: "linear-gradient(135deg, #D97757 0%, #9E472A 100%)",
            title: "MindFlow — Nền tảng quản lý thói quen",
            summary: "Ứng dụng web tối giản giúp sinh viên và người đi làm theo dõi mục tiêu tuần, kết hợp nhật ký phản tư (reflection).",
            impact: "12.000+ người dùng đăng ký trong 3 tháng đầu",
            role: "Product Lead & UI Designer",
            details: "Xây dựng từ giai đoạn khảo sát 150 người dùng trẻ, thiết kế wireframe trên Figma đến phối hợp lập trình và ra mắt phiên bản Beta. Tập trung vào trải nghiệm không gây áp lực (mindful productivity).",
            tools: ["Figma", "Product Discovery", "HTML/CSS/JS", "Analytics"]
          },
          {
            id: "proj-2",
            category: "event",
            categoryLabel: "Sự kiện & Cộng đồng",
            year: "2024",
            icon: "✨",
            gradient: "linear-gradient(135deg, #4A7C59 0%, #2C4F37 100%)",
            title: "SparkFest 2024 — Ngày hội Sáng tạo trẻ",
            summary: "Chuỗi sự kiện kết nối 30+ diễn giả, triển lãm tương tác và workshop thực hành dành cho sinh viên tại TP.HCM.",
            impact: "3.500+ người tham dự trực tiếp & 250K lượt tiếp cận",
            role: "Trưởng ban Tổ chức (Project Leader)",
            details: "Chịu trách nhiệm tổng thể về kịch bản trải nghiệm, ngân sách, điều phối 60 tình nguyện viên và làm việc với 12 nhà tài trợ. Sự kiện đạt điểm hài lòng trung bình 4.8/5 từ người tham dự.",
            tools: ["Event Planning", "Partnership", "Team Leadership", "Notion"]
          },
          {
            id: "proj-3",
            category: "design",
            categoryLabel: "Thiết kế & Sáng tạo",
            year: "2024",
            icon: "🎨",
            gradient: "linear-gradient(135deg, #3B6E8C 0%, #1E3F54 100%)",
            title: "GreenCampus — Chiến dịch Sống Xanh",
            summary: "Bộ nhận diện truyền thông và chuỗi thử thách tương tác khuyến khích giảm rác thải nhựa trong khuôn viên đại học.",
            impact: "Giảm 40% ly nhựa dùng một lần tại 5 điểm căng-tin",
            role: "Creative Director",
            details: "Thiết kế hệ thống nhận diện thị giác thân thiện, bộ ấn phẩm truyền thông số và phối hợp cùng các câu lạc bộ sinh viên triển khai trạm đổi chai nhựa lấy cây xanh.",
            tools: ["Brand Identity", "Campaign Strategy", "Copywriting", "Figma"]
          },
          {
            id: "proj-4",
            category: "product",
            categoryLabel: "Sản phẩm số",
            year: "2023",
            icon: "📚",
            gradient: "linear-gradient(135deg, #8B5E83 0%, #52324D 100%)",
            title: "OpenNotes — Kho tài liệu mở",
            summary: "Thư viện chia sẻ ghi chú học tập và lộ trình kỹ năng miễn phí được đóng góp bởi cộng đồng sinh viên.",
            impact: "500+ tài liệu được kiểm duyệt & 45K lượt tải",
            role: "Co-founder & Operations",
            details: "Thiết lập quy trình biên tập, phân loại nội dung và xây dựng cộng đồng hơn 30 cộng tác viên nòng cốt duy trì chất lượng tài liệu mỗi học kỳ.",
            tools: ["Community Ops", "Information Architecture", "Notion", "Web"]
          },
          {
            id: "proj-5",
            category: "event",
            categoryLabel: "Sự kiện & Cộng đồng",
            year: "2023",
            icon: "🚀",
            gradient: "linear-gradient(135deg, #C98A3E 0%, #87551B 100%)",
            title: "Future Builders Hackathon",
            summary: "Cuộc thi 48 giờ giải quyết bài toán đô thị thông minh bằng công nghệ dành cho các đội thi liên ngành.",
            impact: "65 đội thi • 180 thí sinh • 5 dự án được ươm tạo",
            role: "Program Manager",
            details: "Điều phối lịch trình 48 giờ liên tục, kết nối 20 mentor từ các công ty công nghệ và tổ chức vòng chung kết Demo Day trước hội đồng giám khảo.",
            tools: ["Program Design", "Mentor Matching", "Operations"]
          },
          {
            id: "proj-6",
            category: "design",
            categoryLabel: "Thiết kế & Sáng tạo",
            year: "2022",
            icon: "📖",
            gradient: "linear-gradient(135deg, #5C6B73 0%, #2F393E 100%)",
            title: "Zine: Những ngày nắng nhẹ",
            summary: "Ấn phẩm tạp chí ảnh & tản văn độc lập ghi lại câu chuyện của những người trẻ làm nghề sáng tạo tại Sài Gòn.",
            impact: "Phát hành 1.000 bản in & triển lãm mini",
            role: "Biên tập & Thiết kế dàn trang",
            details: "Thực hiện phỏng vấn 12 nhân vật, chụp ảnh phim 35mm và tự tay dàn trang cho ấn phẩm đầu tay.",
            tools: ["Editorial Design", "Photography", "Storytelling"]
          }
        ]
      },
      corner: {
        eyebrow: "Góc nhỏ yêu thích",
        title: "Ngoài công việc, mình thích gì?",
        subtitle: "Một chút nhịp chậm giữa những deadline — nơi mình nạp lại năng lượng và tìm cảm hứng mới.",
        hobbies: [
          {
            emoji: "📷",
            title: "Nhiếp ảnh đường phố",
            desc: "Lang thang cuối tuần với chiếc máy ảnh nhỏ để bắt lại những khoảnh khắc ánh nắng và nhịp sống bình dị."
          },
          {
            emoji: "☕",
            title: "Cà phê Pour-over",
            desc: "Thử nghiệm các loại hạt rang nhẹ mỗi sáng. Một bình V60 ngon là cách tuyệt vời để bắt đầu ngày mới."
          },
          {
            emoji: "✍️",
            title: "Đọc & Viết tản văn",
            desc: "Ghi chép lại những suy ngẫm về công việc, sách hay và những bài học nhỏ trên hành trình trưởng thành."
          },
          {
            emoji: "🎧",
            title: "Nhạc Lo-fi & Jazz",
            desc: "Luôn có một playlist êm dịu đồng hành trong lúc lên ý tưởng, thiết kế hay chạy deadline."
          }
        ],
        musicLabel: "Âm nhạc thư giãn • Nhấn để nghe thử",
        tracks: [
          { title: "Morning Pour-Over", artist: "Ambient Lo-fi • Bùi Anh Minh Corner", freqs: [261.63, 329.63, 392.00, 493.88] },
          { title: "Saigon Rainy Afternoon", artist: "Warm Rhodes • Chill Study", freqs: [220.00, 261.63, 329.63, 392.00] },
          { title: "Late Night Sketchbook", artist: "Soft Synth • Deep Focus", freqs: [293.66, 349.23, 440.00, 523.25] }
        ],
        nextTrack: "Đổi bài",
        quote: "“Làm những điều tử tế một cách chỉn chu, dù là chi tiết nhỏ nhất — rồi mọi kết nối đẹp đẽ sẽ tự tìm đến.”",
        quoteAuthor: "— Ghi chú cá nhân"
      },
      contact: {
        eyebrow: "Liên hệ",
        title: "Cùng trò chuyện nhé!",
        subtitle: "Bạn có một ý tưởng dự án, một sự kiện cần người đồng hành, hay đơn giản là muốn kết nối? Đừng ngần ngại nhắn cho mình.",
        copyBtn: "Sao chép",
        copiedToast: "Đã sao chép vào bộ nhớ tạm!",
        form: {
          nameLabel: "Tên của bạn",
          namePlaceholder: "Nguyễn Văn A",
          emailLabel: "Email",
          emailPlaceholder: "ban@example.com",
          subjectLabel: "Chủ đề",
          subjectPlaceholder: "Hợp tác dự án / Trao đổi công việc...",
          messageLabel: "Lời nhắn",
          messagePlaceholder: "Chia sẻ đôi chút về điều bạn đang ấp ủ...",
          submit: "Gửi lời nhắn",
          sentToast: "Cảm ơn bạn! Lời nhắn đã được ghi nhận (chế độ giả lập)."
        }
      },
      footer: {
        copyright: "© 2026 Bùi Anh Minh. Được thiết kế với sự chỉn chu.",
        note: "Mẹo: Bạn có thể chỉnh sửa toàn bộ thông tin giả lập tại file data.js",
        backToTop: "Lên đầu trang ↑"
      }
    },

    en: {
      nav: {
        hello: "Hello",
        journey: "My Journey",
        projects: "Projects",
        corner: "Cherished Corner",
        contact: "Contact"
      },
      hero: {
        greeting: "Hello, I'm",
        role: "Product Builder • Project Leader • Creative Technologist",
        bio: "I love bridging technology, experience design, and project leadership to craft digital products and community initiatives with care and clarity.",
        ctaPrimary: "Explore Projects",
        ctaSecondary: "Get in Touch",
        portraitNote: "Creative & Workspace"
      },
      stats: [
        { value: "4+", label: "Years of Experience" },
        { value: "35+", label: "Projects & Campaigns" },
        { value: "80K+", label: "Users & Participants" },
        { value: "15+", label: "Partner Organizations" }
      ],
      journey: {
        eyebrow: "My Journey",
        title: "Milestones along the way",
        subtitle: "From university clubs to leading cross-functional product teams and community programs — every chapter shaped how I think and collaborate.",
        skillsTitle: "Skills & Toolkit",
        timeline: [
          {
            period: "2024 — Present",
            org: "NovaLab Studio (Sample)",
            title: "Project Lead & Product Strategist",
            desc: "Leading cross-functional teams (Design, Tech, Content) to ship interactive web experiences and brand campaigns for 10+ clients."
          },
          {
            period: "2022 — 2024",
            org: "TechCommunity VN (Sample)",
            title: "Event & Community Coordinator",
            desc: "Designed and executed 20+ tech events, hackathons, and hands-on workshops ranging from 200 to 3,000 attendees."
          },
          {
            period: "2021 — 2022",
            org: "Student Club Leadership (Sample)",
            title: "Head of Media & Events",
            desc: "Managed a 25-member team to run orientation weeks, academic competitions, and community outreach programs."
          },
          {
            period: "2019 — 2023",
            org: "University of Technology (Sample)",
            title: "B.S. in Information Technology & Digital Business",
            desc: "Graduated with Honors. Focused on User Experience (UX), Agile Project Management, and Web Engineering."
          }
        ],
        skillGroups: [
          {
            title: "Leadership & Strategy",
            items: ["Agile / Scrum", "Event Planning", "Product Thinking", "Community Building", "Team Facilitation"]
          },
          {
            title: "Design & Tech",
            items: ["UI/UX Design", "Figma", "HTML / CSS / JS", "Notion & Linear", "AI Workflows"]
          },
          {
            title: "Languages",
            items: ["Vietnamese (Native)", "English (IELTS 7.5 - Sample)"]
          }
        ]
      },
      projects: {
        eyebrow: "Featured Projects",
        title: "Selected works & initiatives",
        subtitle: "A curated mix of digital products, community events, and creative projects (placeholder data ready for you to customize).",
        filters: [
          { id: "all", label: "All" },
          { id: "product", label: "Digital Products" },
          { id: "event", label: "Events & Community" },
          { id: "design", label: "Design & Creative" }
        ],
        viewDetail: "View details →",
        modalLabels: {
          role: "Role",
          impact: "Key Impact",
          tools: "Tools & Skills"
        },
        items: [
          {
            id: "proj-1",
            category: "product",
            categoryLabel: "Digital Product",
            year: "2025",
            icon: "🧭",
            gradient: "linear-gradient(135deg, #D97757 0%, #9E472A 100%)",
            title: "MindFlow — Mindful Habit Tracker",
            summary: "A calm, minimalist web app helping students and young professionals track weekly goals with gentle reflection prompts.",
            impact: "12,000+ sign-ups in the first 3 months",
            role: "Product Lead & UI Designer",
            details: "Led user discovery with 150 young adults, crafted Figma prototypes, and partnered with engineers to launch the public beta.",
            tools: ["Figma", "Product Discovery", "HTML/CSS/JS", "Analytics"]
          },
          {
            id: "proj-2",
            category: "event",
            categoryLabel: "Events & Community",
            year: "2024",
            icon: "✨",
            gradient: "linear-gradient(135deg, #4A7C59 0%, #2C4F37 100%)",
            title: "SparkFest 2024 — Youth Creative Festival",
            summary: "A full-day festival featuring 30+ speakers, interactive booths, and hands-on workshops in Ho Chi Minh City.",
            impact: "3,500+ attendees & 250K social reach",
            role: "Project Leader",
            details: "Owned end-to-end experience design, budgeting, 60 volunteers, and 12 sponsor partnerships with a 4.8/5 satisfaction score.",
            tools: ["Event Planning", "Partnership", "Team Leadership", "Notion"]
          },
          {
            id: "proj-3",
            category: "design",
            categoryLabel: "Design & Creative",
            year: "2024",
            icon: "🎨",
            gradient: "linear-gradient(135deg, #3B6E8C 0%, #1E3F54 100%)",
            title: "GreenCampus Sustainability Campaign",
            summary: "Visual identity and interactive campus challenge encouraging students to cut down single-use plastics.",
            impact: "40% reduction in disposable cups across 5 canteens",
            role: "Creative Director",
            details: "Designed the friendly visual system, social assets, and bottle-for-plant exchange booths alongside student clubs.",
            tools: ["Brand Identity", "Campaign Strategy", "Copywriting", "Figma"]
          },
          {
            id: "proj-4",
            category: "product",
            categoryLabel: "Digital Product",
            year: "2023",
            icon: "📚",
            gradient: "linear-gradient(135deg, #8B5E83 0%, #52324D 100%)",
            title: "OpenNotes — Student Study Hub",
            summary: "An open library of curated study notes and skill roadmaps contributed by university students.",
            impact: "500+ curated guides & 45K downloads",
            role: "Co-founder & Operations",
            details: "Built editorial workflows and a 30-contributor community keeping resources updated every semester.",
            tools: ["Community Ops", "Information Architecture", "Notion", "Web"]
          },
          {
            id: "proj-5",
            category: "event",
            categoryLabel: "Events & Community",
            year: "2023",
            icon: "🚀",
            gradient: "linear-gradient(135deg, #C98A3E 0%, #87551B 100%)",
            title: "Future Builders Hackathon",
            summary: "A 48-hour interdisciplinary hackathon tackling smart-city challenges with technology.",
            impact: "65 teams • 180 builders • 5 incubated projects",
            role: "Program Manager",
            details: "Coordinated the 48-hour schedule, matched 20 industry mentors, and produced the final Demo Day.",
            tools: ["Program Design", "Mentor Matching", "Operations"]
          },
          {
            id: "proj-6",
            category: "design",
            categoryLabel: "Design & Creative",
            year: "2022",
            icon: "📖",
            gradient: "linear-gradient(135deg, #5C6B73 0%, #2F393E 100%)",
            title: "Zine: Soft Sunny Days",
            summary: "An independent photo & essay zine capturing stories of young creatives in Saigon.",
            impact: "1,000 printed copies & mini exhibition",
            role: "Editor & Layout Designer",
            details: "Interviewed 12 creatives, shot 35mm film photography, and designed the editorial layout.",
            tools: ["Editorial Design", "Photography", "Storytelling"]
          }
        ]
      },
      corner: {
        eyebrow: "My Cherished Corner",
        title: "Outside of work, what brings me joy?",
        subtitle: "A slower corner between deadlines — where I recharge and gather fresh inspiration.",
        hobbies: [
          {
            emoji: "📷",
            title: "Street Photography",
            desc: "Weekend walks with a compact camera, chasing warm afternoon light and everyday stories."
          },
          {
            emoji: "☕",
            title: "Pour-Over Coffee",
            desc: "Dialing in light-roast beans every morning. A good V60 brew is my favorite daily ritual."
          },
          {
            emoji: "✍️",
            title: "Reading & Journaling",
            desc: "Collecting thoughts on design, books, and quiet lessons learned along the way."
          },
          {
            emoji: "🎧",
            title: "Lo-fi & Jazz",
            desc: "Always keeping a warm playlist running while sketching ideas or focusing deeply."
          }
        ],
        musicLabel: "Ambient Corner • Click to play",
        tracks: [
          { title: "Morning Pour-Over", artist: "Ambient Lo-fi • Bùi Anh Minh Corner", freqs: [261.63, 329.63, 392.00, 493.88] },
          { title: "Saigon Rainy Afternoon", artist: "Warm Rhodes • Chill Study", freqs: [220.00, 261.63, 329.63, 392.00] },
          { title: "Late Night Sketchbook", artist: "Soft Synth • Deep Focus", freqs: [293.66, 349.23, 440.00, 523.25] }
        ],
        nextTrack: "Next track",
        quote: "“Do kind, thoughtful work down to the smallest detail — meaningful connections will naturally follow.”",
        quoteAuthor: "— Personal note"
      },
      contact: {
        eyebrow: "Contact Me",
        title: "Let’s start a conversation!",
        subtitle: "Have a project idea, an upcoming event, or just want to say hello? Feel free to reach out.",
        copyBtn: "Copy",
        copiedToast: "Copied to clipboard!",
        form: {
          nameLabel: "Your Name",
          namePlaceholder: "Alex Nguyen",
          emailLabel: "Email",
          emailPlaceholder: "you@example.com",
          subjectLabel: "Subject",
          subjectPlaceholder: "Project collaboration / Hello...",
          messageLabel: "Message",
          messagePlaceholder: "Tell me a bit about what you have in mind...",
          submit: "Send Message",
          sentToast: "Thank you! Your message has been recorded (demo mode)."
        }
      },
      footer: {
        copyright: "© 2026 Bùi Anh Minh. Crafted with care.",
        note: "Tip: Edit all placeholder content easily in data.js",
        backToTop: "Back to top ↑"
      }
    }
  }
};
