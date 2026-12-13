export const projects = [
  {
    id: "etask",
    name: "eTask",
    headline: {
      vi: "Quản lý văn bản và giao nhiệm vụ",
      en: "Document and task management",
    },
    images: [
      "/projects/etask-tong-quan.webp",
      "/projects/etask-dang-nhap.webp",
      "/projects/etask-van-ban.webp",
      "/projects/etask-nhiem-vu.webp",
      "/projects/etask-uy-quyen.webp",
    ],
    summary: {
      vi: "Văn thư vào sổ văn bản đến và trình lãnh đạo. Lãnh đạo giao việc cho từng đơn vị, đặt hạn xử lý và theo dõi tiến độ trên một bảng tổng hợp.",
      en: "Registry staff log incoming documents and send them for review. Managers assign work to departments, set deadlines and track progress on a shared dashboard.",
    },
    features: {
      vi: [
        "Vào sổ văn bản đến, đọc nội dung từ tệp PDF và ảnh chụp.",
        "Trình lãnh đạo, chuyển đơn vị, giao nhiệm vụ kèm hạn xử lý.",
        "Theo dõi tiến độ, xin gia hạn, ủy quyền khi lãnh đạo vắng.",
        "Lịch công tác, thông báo và bảng tổng hợp theo vai trò.",
      ],
      en: [
        "Register incoming documents and read content from PDFs and photos.",
        "Submit to managers, route to departments, assign tasks with deadlines.",
        "Track progress, request extensions, delegate when managers are away.",
        "Work calendar, notifications, and role-based dashboards.",
      ],
    },
    stack: ["React", "TanStack Query", "Node.js", "Express", "Prisma", "PostgreSQL"],
    role: {
      vi: "Phân tích nghiệp vụ, thiết kế và phát triển toàn bộ hệ thống.",
      en: "Business analysis, design, and full-stack development.",
    },
  },
  {
    id: "agm",
    headline: {
      vi: "Quản lý và vận hành gara ô tô",
      en: "Automotive workshop operations",
    },
    name: {
      vi: "AGM · Quản lý và vận hành garage ô tô",
      en: "AGM · Automotive garage operations",
    },
    images: [
      "/projects/agm-trang-chu.webp",
      "/projects/agm-dang-nhap.webp",
      "/projects/agm-dich-vu.webp",
      "/projects/agm-quy-trinh.webp",
      "/projects/agm-doi-ngu.webp",
    ],
    summary: {
      vi: "Khách đặt lịch trên web hoặc điện thoại. Tại gara, nhân viên tiếp nhận xe, lập báo giá, phân công kỹ thuật viên và ghi nhận phụ tùng đã dùng trước khi thanh toán.",
      en: "Customers book online or on mobile. The workshop team checks in each car, prepares an estimate, assigns a technician and records parts used before billing.",
    },
    features: {
      vi: [
        "Khách hàng xem dịch vụ, phụ tùng và đặt lịch hẹn trên web hoặc điện thoại.",
        "Lễ tân tiếp nhận xe, lập lệnh sửa chữa, báo giá, thanh toán và xử lý cứu hộ.",
        "Quản lý xưởng phân công kỹ thuật viên, theo dõi tiến độ và ghi chú sửa chữa.",
        "Kho phụ tùng nhập xuất, nhà cung cấp, gợi ý nhập hàng; thống kê và phân tích bằng AI.",
      ],
      en: [
        "Customers browse services and parts and book appointments on web or mobile.",
        "Reception handles intake, repair orders, quotes, payments, and roadside rescue.",
        "Workshop leads assign technicians, track progress, and keep repair notes.",
        "Parts inventory with suppliers and restock suggestions; statistics and AI analysis.",
      ],
    },
    stack: ["React", "TypeScript", "Node.js", "Express", "Sequelize", "PostgreSQL"],
    role: {
      vi: "Quản lý dự án, phân tích nghiệp vụ và phát triển backend.",
      en: "Project management, business analysis, and backend development.",
    },
  },
];
