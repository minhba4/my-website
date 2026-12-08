/**
 * ============================================================================
 * FIRST TECH CHALLENGE VIETNAM 2026–2027 (BIOBUZZ™) — DỮ LIỆU WEBSITE
 * ============================================================================
 * Dễ dàng cập nhật nội dung Tiếng Việt (vi) và Tiếng Anh (en) tại đây.
 */

window.FTC_DATA = {
  links: {
    fanpage: "https://www.facebook.com/vn.ftc",
    communityGroup: "https://www.facebook.com/groups/ftcvncommunity",
    firstOfficial: "https://www.firstinspires.org/programs/ftc/",
    ftcDocs: "https://ftc-docs.firstinspires.org/",
    ftcVietnamPortal: "https://ftc.io.vn"
  },
  // Mục tiêu đếm ngược: Regional Championship FTC Vietnam 2026–2027 (25–28/02/2027)
  countdownTargetISO: "2027-02-25T08:00:00+07:00",

  i18n: {
    vi: {
      bannerText: "Mùa giải 2026–2027: BIOBUZZ™ chính thức khởi động tại Việt Nam!",
      bannerLink: "Theo dõi Fanpage vn.ftc →",
      brandTitle: "FIRST® Tech Challenge",
      brandSub: "Vietnam 2026–2027",
      nav: {
        overview: "Tổng quan",
        season: "Mùa giải BIOBUZZ™",
        roadmap: "Lộ trình",
        start: "Tham gia",
        community: "Tài liệu & Cộng đồng",
        registerBtn: "Đăng ký đội thi"
      },
      hero: {
        pill: "MÙA GIẢI 2026–2027 • CHỦ ĐỀ BIOBUZZ™",
        titleStart: "Thiết kế. Lập trình. Bứt phá cùng ",
        titleBlue: "FIRST® Tech Challenge",
        titleOrange: " Vietnam",
        desc: "Giải đấu Robotics chuẩn quốc tế dành cho học sinh lớp 7–12 (12–18 tuổi) do Đại học FPT được FIRST® (Hoa Kỳ) ủy quyền tổ chức độc quyền tại Việt Nam. Nơi các đội thi tự chế tạo robot, lập trình chiến thuật và lan tỏa tinh thần STEM.",
        ctaPrimary: "Đăng ký đội thi 2026–2027",
        ctaSecondary: "Khám phá mùa giải BIOBUZZ™",
        organizer: "Đơn vị tổ chức độc quyền tại Việt Nam: Trường Đại học FPT (FPT University)",
        cardBadge: "2026–2027 SEASON",
        emblemTitle: "BIOBUZZ™",
        emblemSub: "Đa dạng sinh học & Hệ sinh thái tương lai",
        countdownLabel: "Đếm ngược tới Regional Championship (25–28/02/2027)",
        cdUnits: ["Ngày", "Giờ", "Phút", "Giây"],
        specLeft: "Sân đấu chuẩn: 12×12 ft",
        specRight: "Ngôn ngữ: Java / Blocks"
      },
      stats: [
        { num: "12–18", label: "Độ tuổi tham gia (Lớp 7–12)" },
        { num: "5–15", label: "Thành viên mỗi đội thi" },
        { num: "12×12 ft", label: "Sân thi đấu liên minh đối kháng" },
        { num: "USA 🇺🇸", label: "Cơ hội tiến ra FIRST Championship" }
      ],
      overview: {
        eyebrow: "More Than Robots",
        title: "Hơn cả những chú Robot",
        subtitle: "Tại FIRST Tech Challenge, học sinh không chỉ lắp ráp cơ khí mà còn rèn luyện tư duy kỹ thuật, quản trị dự án, thiết kế thương hiệu và kết nối cộng đồng.",
        pillars: [
          {
            icon: "⚙️",
            title: "Cơ khí & Thiết kế CAD",
            desc: "Thiết kế 3D trên phần mềm CAD, gia công và lắp ráp robot từ bộ Kit tiêu chuẩn có thể tái sử dụng qua nhiều mùa giải."
          },
          {
            icon: "💻",
            title: "Lập trình & Tự hành",
            desc: "Lập trình robot bằng Java hoặc Blocks, tích hợp cảm biến, camera nhận diện và tối ưu hóa chế độ tự hành (Autonomous)."
          },
          {
            icon: "🌟",
            title: "Gracious Professionalism®",
            desc: "Cạnh tranh hết mình với chất lượng cao nhất, nhưng luôn giữ thái độ tôn trọng, tử tế và đề cao giá trị nhân văn với mọi đội thi."
          },
          {
            icon: "🤝",
            title: "Cooperative Competition",
            desc: "Tinh thần hợp tác trong cạnh tranh (Coopertition®): sẵn sàng chia sẻ kinh nghiệm, hỗ trợ kỹ thuật cho đối thủ và phối hợp ăn ý trong liên minh 2v2."
          }
        ]
      },
      season: {
        eyebrow: "Mùa giải 2026–2027",
        title: "Chủ đề BIOBUZZ™ — Bảo vệ đa dạng sinh học",
        subtitle: "Lấy cảm hứng từ vai trò của các loài thụ phấn và hệ sinh thái tự nhiên, robot sẽ thực hiện các nhiệm vụ thu thập phấn hoa, mật hoa và cân bằng sinh thái trên sân đấu 12×12 ft.",
        tabs: [
          {
            id: "auto",
            label: "Tự động (Autonomous)",
            title: "Giai đoạn Tự động (30 giây đầu)",
            desc: "Robot vận hành hoàn toàn tự động theo chương trình đã lập trình sẵn mà không có sự can thiệp của người điều khiển.",
            bullets: [
              "• Nhận diện vị trí mục tiêu bằng cảm biến / camera (AprilTags).",
              "• Di chuyển chính xác đến khu vực phân loại phấn hoa & mật hoa.",
              "• Ghi điểm thưởng khởi đầu quan trọng cho liên minh."
            ]
          },
          {
            id: "teleop",
            label: "Điều khiển (TeleOp)",
            title: "Giai đoạn Điều khiển (2 phút tiếp theo)",
            desc: "Hai thành viên lái (Drivers) sử dụng tay cầm để điều khiển robot phối hợp cùng đội liên minh ghi điểm tối đa và hoàn thành đỗ robot cuối trận.",
            bullets: [
              "• Thu thập và vận chuyển các phần tử sinh thái lên các tầng mục tiêu.",
              "• Phối hợp chuyền mẫu vật và chia làn di chuyển với đồng đội trong liên minh 2v2.",
              "• Kích hoạt cơ cấu leo/đỗ robot đúng khu vực quy định ở những giây cuối để nhận điểm thưởng."
            ]
          }
        ],
        docsTitle: "Tài nguyên chính thức mùa giải",
        docs: [
          { title: "FTC Official Program Hub", sub: "firstinspires.org/programs/ftc", url: "https://www.firstinspires.org/programs/ftc/" },
          { title: "FTC Docs & SDK (Java / Blocks)", sub: "ftc-docs.firstinspires.org", url: "https://ftc-docs.firstinspires.org/" },
          { title: "Fanpage FIRST Tech Challenge Vietnam", sub: "facebook.com/vn.ftc — Tin tức & Lịch thi đấu", url: "https://www.facebook.com/vn.ftc" }
        ]
      },
      roadmap: {
        eyebrow: "Lộ trình 2026–2027",
        title: "Hành trình chinh phục đấu trường quốc tế",
        subtitle: "Các mốc thời gian dự kiến cho mùa giải FIRST Tech Challenge Vietnam 2026–2027.",
        steps: [
          { date: "09 / 2026", title: "Kickoff", desc: "Công bố chính thức chủ đề BIOBUZZ™ toàn cầu & mở cổng đăng ký đội thi Việt Nam." },
          { date: "11 / 2026", title: "Đóng đơn", desc: "Chốt danh sách đội thi chính thức tham gia mùa giải FTC Vietnam 2026–2027." },
          { date: "12/2026–01/2027", title: "Thử thách truyền thông", desc: "Các đội chia sẻ câu chuyện hành trình, sản phẩm sáng tạo và lan tỏa tinh thần STEM tới cộng đồng." },
          { date: "25–28/02/2027", title: "Regional Championship", desc: "FTC Vietnam Regional Championship — Tranh tài giành vé đại diện Việt Nam." },
          { date: "04 / 2027", title: "FIRST Championship", desc: "Đội vô địch & đạt giải cao nhất tiến tới giải vô địch thế giới tại Hoa Kỳ." }
        ]
      },
      start: {
        eyebrow: "Bắt đầu hành trình",
        title: "Làm thế nào để lập một đội thi FTC?",
        subtitle: "Bạn không cần phải là kỹ sư chuyên nghiệp mới có thể bắt đầu — chỉ cần đam mê khám phá và tinh thần đồng đội.",
        steps: [
          { title: "Tìm 1–2 Huấn luyện viên (Coach / Mentor)", desc: "Thầy cô giáo, phụ huynh hoặc sinh viên/kỹ sư có thể đồng hành định hướng an toàn và kết nối nguồn lực cho đội." },
          { title: "Tập hợp đội hình 5–15 học sinh", desc: "Phân chia vai trò đa dạng: Cơ khí, Lập trình, Thiết kế, Truyền thông, Tài chính & Chiến thuật." },
          { title: "Đăng ký & Chuẩn bị Bộ Kit Robot", desc: "Đăng ký mã số đội theo hướng dẫn của BTC FTC Vietnam và trang bị bộ điều khiển, khung nhôm, động cơ chuẩn FTC." },
          { title: "Lập sổ tay kỹ thuật & Cộng đồng", desc: "Ghi chép quá trình thiết kế (Engineering Portfolio) và chia sẻ STEM tới cộng đồng để tranh các giải thưởng phụ danh giá." }
        ],
        checklistTitle: "Checklist sẵn sàng cho đội mới",
        checklistItems: [
          "Đã có ít nhất 2 Coach/Mentor đồng hành",
          "Đủ từ 5–15 thành viên (lớp 7–12)",
          "Có không gian làm việc & thử nghiệm cơ bản",
          "Đã theo dõi Fanpage facebook.com/vn.ftc",
          "Đã chuẩn bị laptop cài đặt FTC SDK (Java/Blocks)"
        ]
      },
      community: {
        eyebrow: "Kết nối & Tài liệu",
        title: "Đồng hành cùng cộng đồng FTC Vietnam",
        subtitle: "Cập nhật thông báo mới nhất, lịch tập huấn và câu chuyện truyền cảm hứng từ các đội thi trên cả nước.",
        cards: [
          {
            title: "Fanpage chính thức vn.ftc",
            desc: "Kênh cập nhật nhanh nhất về thể lệ đăng ký, workshop kỹ thuật, lịch thi đấu và kết quả giải đấu tại Việt Nam.",
            btn: "Mở Facebook vn.ftc ↗",
            url: "https://www.facebook.com/vn.ftc"
          },
          {
            title: "Cổng thông tin FTC Vietnam",
            desc: "Trang thông tin chính thức của Ban Tổ Chức FIRST Tech Challenge Vietnam tại Đại học FPT.",
            btn: "Truy cập ftc.io.vn ↗",
            url: "https://ftc.io.vn"
          },
          {
            title: "FIRST Tech Challenge Vietnam Community",
            desc: "Cộng đồng giao lưu, hỏi đáp kỹ thuật, tìm đồng đội và chia sẻ kinh nghiệm giữa các đội thi FTC trên toàn quốc.",
            btn: "Tham gia Group Cộng đồng ↗",
            url: "https://www.facebook.com/groups/ftcvncommunity"
          },
          {
            title: "Tài liệu kỹ thuật FIRST®",
            desc: "Hướng dẫn chi tiết về Control Hub, Driver Station, luật thi đấu và SDK lập trình từ FIRST Hoa Kỳ.",
            btn: "Xem FTC Docs ↗",
            url: "https://ftc-docs.firstinspires.org/"
          }
        ]
      },
      modal: {
        title: "Đăng ký nhận thông tin đội thi 2026–2027",
        sub: "Để lại thông tin để nhận hướng dẫn lập đội và lịch Kickoff mùa giải BIOBUZZ™ (Biểu mẫu demo).",
        teamLabel: "Tên đội / Trường học",
        teamPlaceholder: "VD: GreenBots - THPT Chuyên...",
        roleLabel: "Vai trò của bạn",
        roles: ["Học sinh / Đội trưởng", "Giáo viên / Coach", "Phụ huynh / Mentor", "Tình nguyện viên"],
        emailLabel: "Email liên hệ",
        emailPlaceholder: "coach@school.edu.vn",
        noteLabel: "Ghi chú thêm",
        notePlaceholder: "Số lượng thành viên dự kiến hoặc câu hỏi của bạn...",
        submit: "Gửi đăng ký",
        toast: "Đã ghi nhận thông tin đăng ký đội thi! Theo dõi thêm tại facebook.com/vn.ftc."
      },
      footer: {
        copy: "© 2026 FIRST® Tech Challenge Vietnam (Mùa giải BIOBUZZ™ 2026–2027). Giao diện tham khảo firstinspires.org/programs/ftc & facebook.com/vn.ftc.",
        fanpage: "Fanpage vn.ftc",
        communityGroup: "Community Group",
        official: "FIRST® Official",
        top: "Lên đầu trang ↑"
      }
    },

    en: {
      bannerText: "2026–2027 Season: BIOBUZZ™ is kicking off in Vietnam!",
      bannerLink: "Follow vn.ftc Fanpage →",
      brandTitle: "FIRST® Tech Challenge",
      brandSub: "Vietnam 2026–2027",
      nav: {
        overview: "Overview",
        season: "BIOBUZZ™ Season",
        roadmap: "Roadmap",
        start: "Get Started",
        community: "Resources",
        registerBtn: "Register Team"
      },
      hero: {
        pill: "2026–2027 SEASON • BIOBUZZ™",
        titleStart: "Design. Code. Compete with ",
        titleBlue: "FIRST® Tech Challenge",
        titleOrange: " Vietnam",
        desc: "An international robotics competition for students in Grades 7–12 (ages 12–18), exclusively organized in Vietnam by FPT University under FIRST® (USA). Build competition robots, code autonomous strategies, and grow beyond STEM.",
        ctaPrimary: "Register 2026–2027 Team",
        ctaSecondary: "Explore BIOBUZZ™ Game",
        organizer: "Exclusive Organizer in Vietnam: FPT University",
        cardBadge: "2026–2027 SEASON",
        emblemTitle: "BIOBUZZ™",
        emblemSub: "Biodiversity & Sustainable Ecosystems",
        countdownLabel: "Countdown to Regional Championship (Feb 25–28, 2027)",
        cdUnits: ["Days", "Hours", "Mins", "Secs"],
        specLeft: "Field Size: 12×12 ft",
        specRight: "Coding: Java / Blocks"
      },
      stats: [
        { num: "12–18", label: "Student Ages (Grades 7–12)" },
        { num: "5–15", label: "Team Members per Squad" },
        { num: "12×12 ft", label: "Head-to-Head Alliance Field" },
        { num: "USA 🇺🇸", label: "Pathway to FIRST Championship" }
      ],
      overview: {
        eyebrow: "More Than Robots",
        title: "More Than Just Building Robots",
        subtitle: "FIRST Tech Challenge empowers students to master engineering, coding, business planning, branding, and community outreach.",
        pillars: [
          {
            icon: "⚙️",
            title: "Engineering & CAD",
            desc: "Design 3D mechanisms in CAD and assemble robots using a reusable standard aluminum & electronics kit."
          },
          {
            icon: "💻",
            title: "Programming & AI Vision",
            desc: "Program in Java or Blocks, integrate sensors and AprilTag vision, and optimize Autonomous routines."
          },
          {
            icon: "🌟",
            title: "Gracious Professionalism®",
            desc: "Doing high-quality work and competing fiercely while treating every participant with respect, kindness, and empathy."
          },
          {
            icon: "🤝",
            title: "Cooperative Competition",
            desc: "Coopertition® in action: sharing knowledge, helping rival teams solve technical challenges, and thriving together in 2v2 alliances."
          }
        ]
      },
      season: {
        eyebrow: "2026–2027 Season",
        title: "BIOBUZZ™ — Biodiversity Conservation",
        subtitle: "Inspired by pollinators and thriving ecosystems, robots collect and score pollen & nectar elements on a 12×12 ft field.",
        tabs: [
          {
            id: "auto",
            label: "Autonomous",
            title: "Autonomous Period (First 30 Seconds)",
            desc: "Robots operate completely on pre-programmed instructions without driver input.",
            bullets: [
              "• Detect targets using sensors and camera vision (AprilTags).",
              "• Navigate accurately to score initial pollen & nectar bonuses.",
              "• Set a strong point advantage for your alliance."
            ]
          },
          {
            id: "teleop",
            label: "TeleOp",
            title: "Driver-Controlled Period (2 Minutes)",
            desc: "Two drivers control the robot via gamepads, collaborating with their alliance partner to maximize points and complete end-of-match parking.",
            bullets: [
              "• Collect and deliver game elements to tiered scoring zones.",
              "• Coordinate cycles and field lanes with your 2v2 partner.",
              "• Complete ascent or designated zone parking in the closing seconds for bonus points."
            ]
          }
        ],
        docsTitle: "Official Season Resources",
        docs: [
          { title: "FTC Official Program Hub", sub: "firstinspires.org/programs/ftc", url: "https://www.firstinspires.org/programs/ftc/" },
          { title: "FTC Docs & SDK (Java / Blocks)", sub: "ftc-docs.firstinspires.org", url: "https://ftc-docs.firstinspires.org/" },
          { title: "FIRST Tech Challenge Vietnam Fanpage", sub: "facebook.com/vn.ftc — News & Schedules", url: "https://www.facebook.com/vn.ftc" }
        ]
      },
      roadmap: {
        eyebrow: "2026–2027 Roadmap",
        title: "Road to the World Championship",
        subtitle: "Estimated timeline for the FIRST Tech Challenge Vietnam 2026–2027 season.",
        steps: [
          { date: "09 / 2026", title: "Kickoff", desc: "Global BIOBUZZ™ game reveal & Vietnam team registration opens." },
          { date: "11 / 2026", title: "Registration Closes", desc: "Finalizing the official roster of competing teams for FTC Vietnam 2026–2027." },
          { date: "Dec 2026–Jan 2027", title: "Media Challenge", desc: "Teams share their journey, creative content, and STEM outreach stories with the community." },
          { date: "Feb 25–28, 2027", title: "Regional Championship", desc: "FTC Vietnam Regional Championship — competing to represent Vietnam." },
          { date: "04 / 2027", title: "FIRST Championship", desc: "Top advancing teams represent Vietnam in the United States." }
        ]
      },
      start: {
        eyebrow: "Get Started",
        title: "How to start an FTC team?",
        subtitle: "No prior robotics degree required — just curiosity, teamwork, and supportive mentors.",
        steps: [
          { title: "Recruit 1–2 Adult Coaches / Mentors", desc: "Teachers, parents, or engineers guide safety, scheduling, and team growth." },
          { title: "Form a Team of 5–15 Students", desc: "Share roles across mechanical, programming, CAD, outreach, and strategy." },
          { title: "Register & Acquire Your Robot Kit", desc: "Register through FTC Vietnam and prepare your standard FTC Control Hub & parts." },
          { title: "Document Your Engineering Portfolio", desc: "Track iterations and community STEM outreach to compete for judged awards." }
        ],
        checklistTitle: "Rookie Team Readiness Checklist",
        checklistItems: [
          "At least 2 adult Coaches/Mentors committed",
          "5–15 student members (Grades 7–12)",
          "Basic workspace for building & testing",
          "Following facebook.com/vn.ftc for updates",
          "Laptop ready for FTC SDK (Java/Blocks)"
        ]
      },
      community: {
        eyebrow: "Resources & Community",
        title: "Connect with FTC Vietnam",
        subtitle: "Stay up to date with official announcements, workshops, and team stories across Vietnam.",
        cards: [
          {
            title: "Official Fanpage vn.ftc",
            desc: "Fastest updates on team registration, technical workshops, match schedules, and results.",
            btn: "Open Facebook vn.ftc ↗",
            url: "https://www.facebook.com/vn.ftc"
          },
          {
            title: "FTC Vietnam Portal",
            desc: "Official tournament portal hosted by FPT University.",
            btn: "Visit ftc.io.vn ↗",
            url: "https://ftc.io.vn"
          },
          {
            title: "FIRST Tech Challenge Vietnam Community",
            desc: "Facebook community group for Vietnamese FTC teams to connect, ask technical questions, and share experiences.",
            btn: "Join Community Group ↗",
            url: "https://www.facebook.com/groups/ftcvncommunity"
          },
          {
            title: "FIRST® Technical Docs",
            desc: "Detailed guides on Control Hub, Driver Station, Game Manual, and SDK.",
            btn: "Read FTC Docs ↗",
            url: "https://ftc-docs.firstinspires.org/"
          }
        ]
      },
      modal: {
        title: "2026–2027 Team Interest Form",
        sub: "Leave your details to receive team-building guides and BIOBUZZ™ Kickoff updates (demo form).",
        teamLabel: "Team / School Name",
        teamPlaceholder: "e.g., GreenBots - High School...",
        roleLabel: "Your Role",
        roles: ["Student / Team Captain", "Teacher / Coach", "Parent / Mentor", "Volunteer"],
        emailLabel: "Contact Email",
        emailPlaceholder: "coach@school.edu.vn",
        noteLabel: "Notes",
        notePlaceholder: "Estimated team size or any questions...",
        submit: "Submit Interest",
        toast: "Interest recorded! Follow facebook.com/vn.ftc for official updates."
      },
      footer: {
        copy: "© 2026 FIRST® Tech Challenge Vietnam (BIOBUZZ™ 2026–2027). Inspired by firstinspires.org/programs/ftc & facebook.com/vn.ftc.",
        fanpage: "Fanpage vn.ftc",
        communityGroup: "Community Group",
        official: "FIRST® Official",
        top: "Back to top ↑"
      }
    }
  }
};
