from __future__ import annotations

from copy import deepcopy
from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Cm, Pt, RGBColor


ROOT = Path(__file__).resolve().parents[1]
TEMPLATE = ROOT / "docs" / "Example Report.docx"
OUTPUT = ROOT / "docs" / "BaoCao_Jikkei_Website_GioiThieu.docx"


def clear_body(document: Document) -> None:
    body = document._body._element
    section_properties = body.sectPr
    for child in list(body):
        if child is not section_properties:
            body.remove(child)


def set_margins(document: Document) -> None:
    for section in document.sections:
        section.top_margin = Cm(2.2)
        section.bottom_margin = Cm(2.2)
        section.left_margin = Cm(2.7)
        section.right_margin = Cm(2.2)


def set_base_styles(document: Document) -> None:
    normal = document.styles["Normal"]
    normal.font.name = "Times New Roman"
    normal.font.size = Pt(13)
    normal.paragraph_format.line_spacing = 1.25
    normal.paragraph_format.space_after = Pt(6)

    for name, size in [("Heading 1", 16), ("Heading 2", 14), ("Heading 3", 13)]:
        style = document.styles[name]
        style.font.name = "Times New Roman"
        style.font.bold = True
        style.font.size = Pt(size)
        style.font.color.rgb = RGBColor(0x00, 0x00, 0x00)
        style.paragraph_format.space_before = Pt(10)
        style.paragraph_format.space_after = Pt(6)


def paragraph(document: Document, text: str = "", style: str | None = None, bold_prefix: str | None = None):
    p = document.add_paragraph(style=style)
    if bold_prefix and text.startswith(bold_prefix):
        run = p.add_run(bold_prefix)
        run.bold = True
        p.add_run(text[len(bold_prefix) :])
    else:
        p.add_run(text)
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    return p


def centered(document: Document, text: str, size: int = 14, bold: bool = True, spacing_after: int = 6):
    p = document.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run(text)
    run.bold = bold
    run.font.name = "Times New Roman"
    run.font.size = Pt(size)
    p.paragraph_format.space_after = Pt(spacing_after)
    return p


def heading(document: Document, text: str, level: int = 1):
    p = document.add_heading(text, level=level)
    if level == 1:
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    return p


def add_table(document: Document, headers: list[str], rows: list[list[str]]):
    table = document.add_table(rows=1, cols=len(headers))
    table_style_names = {style.name for style in document.styles if style.type == 3}
    if "Table Grid" in table_style_names:
        table.style = "Table Grid"
    elif "Table Normal" in table_style_names:
        table.style = "Table Normal"
    for idx, header in enumerate(headers):
        cell = table.rows[0].cells[idx]
        cell.text = header
        for p in cell.paragraphs:
            for r in p.runs:
                r.bold = True
    for row in rows:
        cells = table.add_row().cells
        for idx, value in enumerate(row):
            cells[idx].text = value
    document.add_paragraph()
    return table


def bullets(document: Document, items: list[str]) -> None:
    for item in items:
        p = document.add_paragraph()
        p.paragraph_format.left_indent = Cm(0.6)
        p.paragraph_format.first_line_indent = Cm(-0.3)
        p.add_run(f"- {item}")


def page_break(document: Document) -> None:
    document.add_page_break()


def add_cover(document: Document) -> None:
    centered(document, "[TÊN TRƯỜNG]", 15)
    centered(document, "KHOA CÔNG NGHỆ THÔNG TIN", 14)
    document.add_paragraph()
    document.add_paragraph()
    centered(document, "BÁO CÁO BÀI TẬP LỚN", 20)
    centered(document, "TÊN ĐỀ TÀI:", 16)
    centered(document, "XÂY DỰNG WEBSITE GIỚI THIỆU KHU VUI CHƠI JIKKEI", 18)
    document.add_paragraph()
    add_table(
        document,
        ["Thông tin", "Nội dung"],
        [
            ["Sinh viên thực hiện", "Đinh Đình Thành"],
            ["Chủ dự án", "Đinh Đình Thành"],
            ["Mô hình thực hiện", "Dự án cá nhân"],
            ["Thời gian", "07/07/2026 - 17/07/2026"],
            ["Công nghệ", "React TSX, Node.js, Express, Supabase"],
            ["Giảng viên hướng dẫn", "[Cập nhật]"],
        ],
    )
    document.add_paragraph()
    centered(document, "Hà Nội - 2026", 14)
    page_break(document)


def build_document() -> None:
    document = Document(str(TEMPLATE))
    clear_body(document)
    set_margins(document)
    set_base_styles(document)

    add_cover(document)

    heading(document, "NHẬN XÉT CỦA GIẢNG VIÊN HƯỚNG DẪN")
    paragraph(document, "Nhận xét:")
    for _ in range(7):
        paragraph(document, "........................................................................................................................")
    paragraph(document, "Xác nhận của giảng viên hướng dẫn")
    page_break(document)

    heading(document, "LỜI CẢM ƠN")
    paragraph(
        document,
        "Em xin gửi lời cảm ơn đến quý thầy cô đã tạo điều kiện để em thực hiện đề tài xây dựng website giới thiệu khu vui chơi Jikkei. Trong quá trình thực hiện, em có cơ hội vận dụng kiến thức về phân tích yêu cầu, thiết kế cơ sở dữ liệu, xây dựng giao diện người dùng, phát triển API backend và kiểm thử sản phẩm.",
    )
    paragraph(
        document,
        "Đề tài giúp em hiểu rõ hơn cách chuyển một yêu cầu nghiệp vụ thực tế thành sản phẩm phần mềm có thể chạy được, có tài liệu kỹ thuật, có cơ chế quản trị nội dung và có quy trình kiểm thử rõ ràng. Dù đã cố gắng hoàn thiện, sản phẩm vẫn còn có thể tiếp tục cải tiến ở phần visual QA, upload media thật và báo cáo triển khai chi tiết.",
    )
    paragraph(document, "Em xin chân thành cảm ơn!")
    paragraph(document, "Sinh viên thực hiện")
    paragraph(document, "Đinh Đình Thành")
    page_break(document)

    heading(document, "LỜI CAM ĐOAN")
    paragraph(
        document,
        "Em xin cam đoan đề tài “Xây dựng website giới thiệu khu vui chơi Jikkei” là sản phẩm do em thực hiện trong phạm vi bài tập lớn. Các nội dung phân tích, thiết kế, triển khai và kiểm thử trong báo cáo được tổng hợp từ quá trình xây dựng dự án thực tế.",
    )
    paragraph(
        document,
        "Các công nghệ, thư viện và công cụ được sử dụng trong dự án đều được trình bày rõ trong báo cáo. Dữ liệu kiểm thử được đánh dấu bằng các marker QA riêng để tránh nhầm lẫn với dữ liệu vận hành chính thức.",
    )
    paragraph(document, "Sinh viên thực hiện")
    paragraph(document, "Đinh Đình Thành")
    page_break(document)

    heading(document, "MỤC LỤC")
    bullets(
        document,
        [
            "Lời mở đầu",
            "Chương 1: Tổng quan về website giới thiệu Jikkei",
            "Chương 2: Phân tích và thiết kế hệ thống",
            "Chương 3: Cài đặt và kiểm thử hệ thống",
            "Kết luận",
            "Tài liệu tham khảo",
        ],
    )
    page_break(document)

    heading(document, "LỜI MỞ ĐẦU")
    paragraph(
        document,
        "Trong bối cảnh các khu vui chơi, công viên và khu phức hợp giải trí ngày càng cần kênh truyền thông số chuyên nghiệp, website giới thiệu đóng vai trò quan trọng trong việc cung cấp thông tin, tạo niềm tin và chuyển đổi khách truy cập thành hành động cụ thể. Với những đơn vị có nhiều nhóm khách như khách tham quan, đối tác B2B, ứng viên tuyển dụng và đội ngũ vận hành nội bộ, website không chỉ là trang giới thiệu mà còn là một điểm tiếp nhận nhu cầu tập trung.",
    )
    paragraph(
        document,
        "Đề tài Jikkei được xây dựng theo định hướng website giới thiệu cho khu vui chơi/khu phức hợp giải trí. Hệ thống tập trung vào việc trình bày trải nghiệm, giá vé, sự kiện, thông tin liên hệ, tuyển dụng và form yêu cầu báo giá B2B. Phần đặt vé được giữ ở phạm vi redirect sang hệ thống bên ngoài, không xử lý thanh toán hoặc phát hành vé trực tiếp.",
    )
    paragraph(
        document,
        "Báo cáo gồm ba chương chính: Chương 1 trình bày tổng quan bài toán và phạm vi sản phẩm; Chương 2 phân tích yêu cầu, quy trình nghiệp vụ, kiến trúc và cơ sở dữ liệu; Chương 3 trình bày quá trình triển khai, kiểm thử và kết quả đạt được.",
    )
    page_break(document)

    heading(document, "CHƯƠNG 1: TỔNG QUAN VỀ WEBSITE GIỚI THIỆU JIKKEI")
    heading(document, "1.1. Giới thiệu đề tài", 2)
    paragraph(
        document,
        "Jikkei là website giới thiệu dành cho một khu vui chơi/khu phức hợp giải trí. Website được thiết kế nhằm giúp khách tham quan hiểu nhanh khu vui chơi có gì, giá vé ra sao, sự kiện nào đang diễn ra và có thể liên hệ hoặc gửi yêu cầu báo giá một cách thuận tiện.",
    )
    paragraph(
        document,
        "Khác với hệ thống bán vé đầy đủ, Jikkei giữ vai trò chính là kênh giới thiệu và chuyển đổi. Những thao tác phức tạp như thanh toán, phát hành vé, POS/F&B hoặc quản lý CRM đầy đủ không nằm trong phạm vi giai đoạn này.",
    )
    heading(document, "1.2. Mục tiêu của hệ thống", 2)
    bullets(
        document,
        [
            "Xây dựng website public có đầy đủ các trang giới thiệu, trải nghiệm, giá vé, sự kiện, B2B, liên hệ và tuyển dụng.",
            "Cung cấp admin dashboard đơn giản để quản lý nội dung, banner, trải nghiệm, giá vé hiển thị, redirect link, sự kiện, FAQ, lead và tuyển dụng.",
            "Tích hợp Supabase để lưu trữ dữ liệu, hỗ trợ backend API và dữ liệu quản trị.",
            "Giữ đặt vé ở phạm vi redirect-only, không xử lý thanh toán hoặc phát hành vé.",
            "Tạo tài liệu kỹ thuật, schema database, workflow và báo cáo QA phục vụ bàn giao.",
        ],
    )
    heading(document, "1.3. Đối tượng sử dụng", 2)
    add_table(
        document,
        ["Nhóm người dùng", "Mục tiêu", "Cách tương tác"],
        [
            ["Khách tham quan", "Xem thông tin, trải nghiệm, giá vé, sự kiện", "Truy cập public website"],
            ["Đối tác B2B", "Gửi yêu cầu báo giá đoàn/trường học/doanh nghiệp", "Form B2B"],
            ["Ứng viên", "Xem việc làm và gửi hồ sơ", "Trang tuyển dụng"],
            ["Admin", "Quản lý nội dung và xử lý lead", "Đăng nhập /admin"],
        ],
    )
    heading(document, "1.4. Phạm vi thực hiện", 2)
    bullets(
        document,
        [
            "Có thực hiện: public website, backend API, database schema, admin dashboard, public forms, validation, runtime QA.",
            "Không thực hiện: thanh toán trực tiếp, phát hành vé, POS/F&B, app mobile native, CRM đầy đủ.",
            "Tài khoản public user chưa triển khai trong phase này; chỉ admin có đăng nhập.",
        ],
    )
    heading(document, "1.5. Công nghệ sử dụng", 2)
    add_table(
        document,
        ["Thành phần", "Công nghệ"],
        [
            ["Frontend", "React TSX, Vite, Tailwind CSS, React Router, Zustand"],
            ["Backend", "Node.js, TypeScript, Express, Zod"],
            ["Database/Auth/Storage", "Supabase"],
            ["UI/Icon", "Phosphor Icons"],
            ["QA", "TypeScript build, oxlint, route smoke test, HTTP runtime smoke test"],
        ],
    )
    page_break(document)

    heading(document, "CHƯƠNG 2: PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG")
    heading(document, "2.1. Mô hình nghiệp vụ", 2)
    paragraph(
        document,
        "Hệ thống gồm hai khối chính: website public dành cho khách bên ngoài và khu vực admin dành cho chủ dự án/quản trị nội dung. Website public tập trung vào giới thiệu, thu lead và điều hướng; admin dashboard tập trung vào quản lý nội dung và xử lý dữ liệu gửi về.",
    )
    heading(document, "2.2. Chức năng chính", 2)
    add_table(
        document,
        ["Nhóm chức năng", "Mô tả"],
        [
            ["Thông tin giới thiệu", "Trang chủ, giới thiệu, trải nghiệm, sự kiện, FAQ"],
            ["Chuyển đổi", "Giá vé, redirect đặt vé, form liên hệ, form B2B"],
            ["Tuyển dụng", "Danh sách việc làm, form nộp hồ sơ, admin xử lý ứng viên"],
            ["Admin", "Đăng nhập, summary, CRUD nội dung, lead status, application status"],
            ["Media", "Quản lý metadata/path media asset; chưa upload file thật trong phase này"],
        ],
    )
    heading(document, "2.3. Luồng nghiệp vụ tổng quát", 2)
    paragraph(document, "Khách truy cập website, xem thông tin hoặc gửi form. Backend validate dữ liệu, lưu vào Supabase. Admin đăng nhập vào dashboard để xem lead, cập nhật trạng thái hoặc chỉnh sửa nội dung hiển thị trên website.")
    paragraph(document, "Mermaid code tham khảo cho luồng tổng quát:")
    paragraph(
        document,
        "flowchart TD\nA[Khach truy cap website] --> B[Xem trang public]\nB --> C{Nhu cau}\nC -->|Dat ve| D[Redirect sang he thong ban ve]\nC -->|Lien he| E[Gui contact lead]\nC -->|B2B| F[Gui yeu cau bao gia]\nC -->|Ung tuyen| G[Gui ho so]\nE --> H[Supabase]\nF --> H\nG --> H\nI[Admin dang nhap] --> J[Dashboard]\nJ --> K[Quan ly noi dung va lead]",
    )
    heading(document, "2.4. Thiết kế cơ sở dữ liệu", 2)
    paragraph(document, "Cơ sở dữ liệu được quản lý bằng các migration SQL trong thư mục JikkeiBackend/migrations. Toàn bộ migration đã được xác nhận chạy xong trên Supabase.")
    add_table(
        document,
        ["Nhóm bảng", "Bảng chính"],
        [
            ["Nội dung public", "banners, experiences, experience_categories, ticket_products, event_posts, faq_items, job_posts"],
            ["Lead/Form", "contact_leads, b2b_quote_requests, job_applications"],
            ["Admin", "admin_accounts"],
            ["Media", "media_assets"],
            ["Redirect", "redirect_links"],
            ["Hỗ trợ vận hành", "site_settings, audit_logs nếu mở rộng theo schema"],
        ],
    )
    heading(document, "2.5. Thiết kế giao diện", 2)
    bullets(
        document,
        [
            "Trang chủ có hero/banner, CTA, trải nghiệm nổi bật, giá vé nổi bật và sự kiện mới.",
            "Trang trải nghiệm có danh sách card và route chi tiết /trai-nghiem/:slug.",
            "Trang giá vé chỉ hiển thị thông tin và redirect sang hệ thống bán vé ngoài.",
            "Trang admin có tab tổng quan và các module quản trị chính.",
            "Mobile navigation đã có trạng thái accessibility và CTA B2B.",
        ],
    )
    page_break(document)

    heading(document, "CHƯƠNG 3: CÀI ĐẶT VÀ KIỂM THỬ HỆ THỐNG")
    heading(document, "3.1. Cài đặt frontend", 2)
    paragraph(document, "Frontend được xây dựng trong thư mục Jikkei bằng React TSX, Vite và Tailwind CSS. Các route public/admin được quản lý bằng React Router; state nhỏ như mobile menu dùng Zustand.")
    add_table(
        document,
        ["Script", "Mục đích"],
        [
            ["npm.cmd run dev", "Chạy frontend dev server"],
            ["npm.cmd run build", "Build production frontend"],
            ["npm.cmd run lint", "Kiểm tra lint bằng oxlint"],
            ["npm.cmd run smoke:routes", "Kiểm tra các route chính trả HTTP 200 và có root mount"],
        ],
    )
    heading(document, "3.2. Cài đặt backend", 2)
    paragraph(document, "Backend được xây dựng trong thư mục JikkeiBackend bằng Node.js, TypeScript và Express. API dùng Zod để validate dữ liệu và Supabase client để làm việc với database live.")
    add_table(
        document,
        ["Script", "Mục đích"],
        [
            ["npm.cmd run dev", "Chạy backend dev server"],
            ["npm.cmd run typecheck", "Kiểm tra TypeScript không emit"],
            ["npm.cmd run build", "Build backend ra thư mục dist"],
            ["npm.cmd run start", "Chạy backend sau build"],
        ],
    )
    heading(document, "3.3. Các module đã triển khai", 2)
    bullets(
        document,
        [
            "Public read API cho home, experiences, tickets, events, FAQs và jobs.",
            "Public submit API cho contact leads, B2B quote requests và job applications.",
            "Admin auth với token HMAC hết hạn sau 12 giờ.",
            "Admin CRUD cho media assets, banners, experiences, tickets, redirect links, events, FAQs và careers.",
            "Admin status update cho contact/B2B leads và job applications.",
        ],
    )
    heading(document, "3.4. Kết quả kiểm thử", 2)
    add_table(
        document,
        ["Hạng mục", "Kết quả"],
        [
            ["Backend typecheck/build", "Pass"],
            ["Frontend lint/build", "Pass"],
            ["Frontend route smoke", "Pass cho 10 route chính"],
            ["Public form runtime", "Pass, validation trả message tiếng Việt"],
            ["Admin auth/leads/summary", "Pass trên Supabase live"],
            ["Admin CRUD chính", "Pass bằng dữ liệu test riêng"],
        ],
    )
    paragraph(
        document,
        "Các dữ liệu test live được đánh dấu bằng marker như QA_RUNTIME_STATUS_TEST, QA_RUNTIME_FAQ_TEST, QA_RUNTIME_REDIRECT_TEST, QA_RUNTIME_TICKET_TEST, QA_RUNTIME_EVENT_TEST, QA_RUNTIME_EXPERIENCE_TEST, QA_RUNTIME_BANNER_TEST, QA_RUNTIME_MEDIA_TEST, QA_RUNTIME_CAREER_TEST và QA_RUNTIME_APPLICATION_TEST.",
    )
    heading(document, "3.5. Hạn chế và việc còn lại", 2)
    bullets(
        document,
        [
            "Chưa thực hiện visual QA bằng screenshot desktop/mobile do chưa có browser render tool trong lượt làm việc.",
            "Quy trình upload file thật vào Supabase Storage chưa được hoàn thiện, hiện mới quản lý metadata/path.",
            "Cần dọn dữ liệu QA trên Supabase live nếu muốn database sạch trước demo.",
            "Có thể bổ sung sitemap/SEO nâng cao nếu chuyển sang triển khai production.",
        ],
    )
    page_break(document)

    heading(document, "KẾT LUẬN")
    paragraph(
        document,
        "Đề tài đã xây dựng được một hệ thống website giới thiệu Jikkei có đầy đủ các chức năng cốt lõi: public website, form thu lead, backend API, Supabase database, admin dashboard và tài liệu QA/bàn giao. Sản phẩm đã vượt qua các kiểm thử build, lint, route smoke và runtime smoke test cho public/admin API.",
    )
    paragraph(
        document,
        "MVP hiện đạt khoảng 85-90% nếu xét theo mục tiêu demo website giới thiệu kèm admin đơn giản. Nếu xét theo tổng dự án hoàn chỉnh gồm visual QA, quy trình upload Storage, dọn dữ liệu live và báo cáo bàn giao đầy đủ, tiến độ đạt khoảng 78-82%.",
    )
    paragraph(
        document,
        "Trong các bước tiếp theo, dự án nên tập trung vào visual QA, hoàn thiện quy trình media upload, chuẩn hóa dữ liệu demo và chuẩn bị bản trình bày cuối cùng.",
    )

    heading(document, "TÀI LIỆU THAM KHẢO")
    bullets(
        document,
        [
            "Tài liệu React, Vite, React Router, Tailwind CSS.",
            "Tài liệu Node.js, Express, TypeScript, Zod.",
            "Tài liệu Supabase Database, Auth và Storage.",
            "Các tài liệu nội bộ của dự án: WORKFLOW_TOAN_DU_AN.md, PROJECT_HANDOFF.md, QA_RUNTIME_REPORT.md, database-schema.md.",
        ],
    )

    document.save(str(OUTPUT))


if __name__ == "__main__":
    build_document()
    print(OUTPUT)
