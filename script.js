(function () {
  const THEME_KEY = "mk_portfolio_theme";

  const CV_SUMMARY = {
    title: "Tóm tắt nhanh — Phạm Nguyễn Minh Khôi",
    orientation: "Sinh viên ngành Công nghệ thông tin định hướng Kiểm thử phần mềm (QA).",
    education: "Trường Đại học Sư phạm Kỹ thuật — Đại học Đà Nẵng (2025 – 2029).",
    skills: "HTML5 & CSS3 (Cơ bản — Trung bình), Kiểm thử & Viết Test Case (Cơ bản), Git cơ bản (Cơ bản), Ghi chép & Báo cáo lỗi (Khá), Làm việc nhóm (Khá), Quản lý thời gian (Cơ bản — Khá).",
    activities: "UV BCH Liên Chi đoàn Khoa Công nghệ số (2025 – 2026), chiến dịch tình nguyện \"Xuân yêu thương\" tại Nam Trà My (03/2026), học phần Thiết kế web (2026 – 2027), Phó Bí thư Liên Chi đoàn Khoa Công nghệ số (2026 – 2027), tự học & rèn luyện định hướng QA (2025 – Hiện tại).",
    contact: "minhkhoifptgl@gmail.com"
  };

  const PROJECTS = {
    bt5: {
      title: "16_MinhKhoi_CSS_BT5 (FlowAI)",
      group: "Website",
      source: "Bài tập thực hành trên lớp",
      status: "Hoàn thành 100% yêu cầu bài lab",
      tech: "HTML5, CSS3",
      role: "Thực hiện cá nhân theo đề bài thực hành CSS",
      problem: "Thực hành dựng bố cục trang landing giới thiệu sản phẩm quản lý công việc FlowAI rõ ràng, phân tách từng khu vực nội dung.",
      features: "Header điều hướng, khu vực hero + khung mô phỏng công việc, lưới tính năng, các bước thực hiện, bảng giá, đánh giá và chân trang.",
      contribution: "Tự viết cấu trúc HTML5 và định dạng CSS3 cho các khối giao diện theo yêu cầu bài thực hành.",
      challenge: "Căn chỉnh khoảng cách và độ đồng đều chiều cao giữa các thẻ trên từng hàng; xử lý bằng cách rà soát lại các lớp layout và quy tắc lưới.",
      outcome: "Hoàn thành giao diện bài thực hành trên lớp và lưu mã nguồn lên kho lưu trữ TK_WEB.",
      repoUrl: "https://github.com/N139boo/TK_WEB"
    },
    "du-an": {
      title: "Du_an (Lamborghini — Các dòng xe)",
      group: "Website",
      source: "Tự làm thêm",
      status: "Đã xong giao diện cơ bản, đang bổ sung chức năng",
      tech: "HTML5, CSS3",
      role: "Tự thực hiện và chỉnh sửa giao diện",
      problem: "Trình bày thông tin mẫu của các dòng xe Revuelto, Huracán và Urus theo từng thẻ gọn gàng để dễ đọc thông số trực tiếp.",
      features: "Thanh điều hướng neo tới từng dòng xe, lưới thẻ hiển thị tên dòng xe, mô tả ngắn và danh sách thông số kỹ thuật.",
      contribution: "Tự thiết kế bố cục nền tối, tạo các thẻ thông tin và điền thông số mẫu cho từng dòng xe.",
      challenge: "Giữ độ tương phản chữ và viền rõ ràng trên nền tối; xử lý bằng cách chọn màu chữ sáng/xám nhạt và đường viền phân tách các khối.",
      outcome: "Đã hoàn thiện phần giao diện cơ bản và tiếp tục bổ sung thêm chức năng trong quá trình tự rèn luyện.",
      repoUrl: "https://github.com/N139boo/TK_WEB"
    },
    bt7: {
      title: "16_MinhKhoi_CSS_BT7 (KhoiStore VN)",
      group: "Giao diện responsive",
      source: "Bài tập thực hành trên lớp",
      status: "Hoàn thành yêu cầu bài thực hành trên lớp",
      tech: "HTML5, CSS3 (Flexbox, Grid, Media Queries)",
      role: "Thực hiện cá nhân theo đề bài thực hành responsive",
      problem: "Xây dựng trang danh sách sản phẩm co giãn hợp lý trên nhiều kích thước màn hình mà không bị tràn ngang hay vỡ bố cục thẻ.",
      features: "Header dùng Flexbox, lưới thẻ sản phẩm dùng CSS Grid đổi số cột theo độ rộng màn hình, cắt dòng mô tả và hiệu ứng khi rê chuột.",
      contribution: "Tự triển khai bố cục Flexbox/Grid, các mốc media query và hiệu ứng chuyển tiếp trên từng thẻ sản phẩm.",
      challenge: "Tránh các mốc media query ghi đè nhau sai thứ tự; xử lý bằng cách phân tách rõ từng khoảng độ rộng và kiểm tra hiển thị thực tế.",
      outcome: "Hoàn thành yêu cầu bài thực hành trên lớp và rèn thêm thói quen kiểm tra giao diện trên các kích thước khác nhau.",
      repoUrl: "https://github.com/N139boo/TK_WEB"
    }
  };

  // 1. Menu thu gọn trên điện thoại
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");

  function setMenuOpen(isOpen) {
    if (!menuToggle || !siteNav) return;
    siteNav.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      const isCurrentlyOpen = siteNav.classList.contains("is-open");
      setMenuOpen(!isCurrentlyOpen);
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });
  }

  // 2. Đổi giao diện sáng / tối + lưu localStorage
  const themeBtn = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (themeBtn) {
      themeBtn.textContent = isDark ? "Chế độ: Tối" : "Chế độ: Sáng";
      themeBtn.setAttribute("aria-pressed", String(isDark));
    }
  }

  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem(THEME_KEY) || "light";
  } catch (err) {
    savedTheme = "light";
  }
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        localStorage.setItem(THEME_KEY, nextTheme);
      } catch (err) {
        // Bỏ qua nếu trình duyệt chặn localStorage
      }
    });
  }

  // 3. Lọc dự án theo nhóm
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filterValue = btn.getAttribute("data-filter") || "all";

      filterBtns.forEach(function (item) {
        const isActive = item === btn;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      projectCards.forEach(function (card) {
        const category = card.getAttribute("data-category");
        const shouldShow = filterValue === "all" || category === filterValue;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // 4. Modal chi tiết dự án & tóm tắt nhanh (đóng bằng nút hoặc phím Escape, khóa Tab trong modal)
  const modal = document.getElementById("detail-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const modalDoneBtn = document.getElementById("modal-done-btn");
  let lastFocusedElement = null;

  function openModal(titleText, htmlContent) {
    if (!modal || !modalTitle || !modalBody) return;
    lastFocusedElement = document.activeElement;
    modalTitle.textContent = titleText;
    modalBody.innerHTML = htmlContent;
    modal.hidden = false;
    if (closeModalBtn) {
      closeModalBtn.focus();
    }
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll(".open-project-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const id = btn.getAttribute("data-project-id");
      const item = id ? PROJECTS[id] : null;
      if (!item) return;

      openModal(
        item.title,
        "<p><strong>Nhóm:</strong> " + item.group + " • <strong>Công nghệ:</strong> " + item.tech + "</p>" +
        "<p><strong>Nguồn gốc &amp; mức độ hoàn thiện:</strong> " + item.source + " — " + item.status + "</p>" +
        "<p><strong>Bài toán cần giải quyết:</strong> " + item.problem + "</p>" +
        "<p><strong>Các chức năng chính:</strong> " + item.features + "</p>" +
        "<p><strong>Đóng góp cá nhân:</strong> " + item.contribution + " (" + item.role + ")</p>" +
        "<p><strong>Khó khăn và cách xử lý:</strong> " + item.challenge + "</p>" +
        "<p><strong>Kết quả hoặc bài học rút ra:</strong> " + item.outcome + "</p>" +
        "<p><strong>Liên kết:</strong> <a href=\"" + item.repoUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + item.repoUrl + "</a></p>"
      );
    });
  });

  const openCvBtn = document.getElementById("open-cv-btn");
  if (openCvBtn) {
    openCvBtn.addEventListener("click", function () {
      openModal(
        CV_SUMMARY.title,
        "<p><strong>Định hướng:</strong> " + CV_SUMMARY.orientation + "</p>" +
        "<p><strong>Học vấn:</strong> " + CV_SUMMARY.education + "</p>" +
        "<p><strong>Kỹ năng:</strong> " + CV_SUMMARY.skills + "</p>" +
        "<p><strong>Hoạt động:</strong> " + CV_SUMMARY.activities + "</p>" +
        "<p><strong>Liên hệ:</strong> " + CV_SUMMARY.contact + "</p>"
      );
    });
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
  }
  if (modalDoneBtn) {
    modalDoneBtn.addEventListener("click", closeModal);
  }
  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Tab" && modal && !modal.hidden) {
      const focusables = [closeModalBtn, modalDoneBtn].filter(Boolean);
      if (focusables.length === 2) {
        const first = focusables[0];
        const last = focusables[1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    if (event.key === "Escape") {
      closeModal();
      setMenuOpen(false);
    }
  });

  // 5. Kiểm tra form liên hệ & thông báo mô phỏng
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("sender-name");
  const emailInput = document.getElementById("sender-email");
  const subjectInput = document.getElementById("sender-subject");
  const messageInput = document.getElementById("sender-message");
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const subjectError = document.getElementById("subject-error");
  const messageError = document.getElementById("message-error");
  const formStatus = document.getElementById("form-status");

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameVal = nameInput ? nameInput.value.trim() : "";
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const subjectVal = subjectInput ? subjectInput.value.trim() : "";
      const msgVal = messageInput ? messageInput.value.trim() : "";

      let isValid = true;

      if (nameError) nameError.textContent = "";
      if (emailError) emailError.textContent = "";
      if (subjectError) subjectError.textContent = "";
      if (messageError) messageError.textContent = "";
      if (formStatus) formStatus.textContent = "";

      if (!nameVal) {
        if (nameError) nameError.textContent = "Vui lòng nhập họ và tên (không chỉ chứa khoảng trắng).";
        isValid = false;
      }

      if (!emailVal) {
        if (emailError) emailError.textContent = "Vui lòng nhập địa chỉ email.";
        isValid = false;
      } else if (!isValidEmail(emailVal)) {
        if (emailError) emailError.textContent = "Địa chỉ email chưa đúng định dạng.";
        isValid = false;
      }

      if (!subjectVal) {
        if (subjectError) subjectError.textContent = "Vui lòng nhập chủ đề.";
        isValid = false;
      } else if (subjectVal.length < 5) {
        if (subjectError) subjectError.textContent = "Chủ đề cần có ít nhất 5 ký tự.";
        isValid = false;
      }

      if (!msgVal) {
        if (messageError) messageError.textContent = "Vui lòng nhập nội dung tin nhắn.";
        isValid = false;
      } else if (msgVal.length < 20) {
        if (messageError) messageError.textContent = "Nội dung cần có ít nhất 20 ký tự.";
        isValid = false;
      }

      if (!isValid) return;

      if (formStatus) {
        formStatus.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
      }
      contactForm.reset();
    });
  }

  // 6. Nút về đầu trang & cập nhật năm hiện tại
  const scrollTopBtn = document.getElementById("scroll-top-btn");
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();