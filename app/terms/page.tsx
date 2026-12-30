import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Điều Khoản Sử Dụng & Giải Quyết Khiếu Nại | LexiHub',
  description:
    'Điều khoản sử dụng, minh bạch nội dung AI và quy trình giải quyết khiếu nại tại LexiHub (lexihub.tech).',
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 text-slate-300">
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-amber-400">
        LEXIHUB · ĐIỀU KHOẢN &amp; MINH BẠCH (2026)
      </p>
      <h1 className="mb-3 text-3xl font-bold text-white">
        Điều Khoản Sử Dụng &amp; Giải Quyết Khiếu Nại
      </h1>
      <p className="mb-8 text-xs text-slate-400">
        Phiên bản: v2.0-2026-12-30 · Chủ quản: Hộ Kinh Doanh Nguyễn Thanh Tùng 1983 (MSHKD: 001083036632).
      </p>

      <div className="space-y-6 text-sm leading-relaxed">
        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">1. Phạm vi dịch vụ &amp; Miễn trừ trách nhiệm</h2>
          <p>
            LexiHub là thư viện prompt, AI skills, bot persona và workflow tham khảo kỹ thuật phục vụ vận hành nội bộ và cộng đồng. Nội dung do AI hỗ trợ tạo lập mang tính tham khảo, không cấu thành tư vấn pháp lý, kế toán hay tài chính có chứng chỉ.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">2. Minh bạch nội dung AI (Luật AI 134/2025/QH15)</h2>
          <p>
            Mọi hình ảnh, âm thanh hoặc video AI mô phỏng người thật hoặc sự kiện thực tế (nếu có) được gắn nhãn minh bạch và giữ nguyên siêu dữ liệu nhận dạng máy đọc theo Luật Trí tuệ nhân tạo 134/2025/QH15 &amp; Nghị định 142/2026/NĐ-CP.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">3. Phương thức tiếp nhận &amp; giải quyết khiếu nại</h2>
          <p>
            Mọi phản ánh, yêu cầu gỡ bỏ hoặc khiếu nại vui lòng gửi tới{' '}
            <a href="mailto:hello@tvtagency.com" className="text-amber-400 underline">
              hello@tvtagency.com
            </a>{' '}
            hoặc{' '}
            <Link href="/privacy-request" className="text-amber-400 underline">
              /privacy-request
            </Link>
            . Chúng tôi xác nhận tiếp nhận trong <strong>02 ngày làm việc</strong> và xử lý trong <strong>05–07 ngày làm việc</strong>.
          </p>
        </section>
      </div>
    </main>
  );
}
