import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Chính Sách Bảo Vệ Dữ Liệu Cá Nhân (Luật 91/2025) | LexiHub',
  description:
    'Chính sách bảo vệ dữ liệu cá nhân của LexiHub (lexihub.tech) tuân thủ Luật 91/2025/QH15 và Nghị định 356/2025/NĐ-CP.',
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 text-slate-300">
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-amber-400">
        LEXIHUB · PHÁP LÝ &amp; BẢO MẬT (2026)
      </p>
      <h1 className="mb-3 text-3xl font-bold text-white">
        Chính Sách Bảo Vệ Dữ Liệu Cá Nhân
      </h1>
      <p className="mb-8 text-xs text-slate-400">
        Phiên bản: v2.0-2026-12-30 · Căn cứ: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15, Nghị định 356/2025/NĐ-CP &amp; Nghị định 392/2026/NĐ-CP.
      </p>

      <div className="space-y-6 text-sm leading-relaxed">
        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">1. Chủ quản &amp; Bên Kiểm soát dữ liệu</h2>
          <p>
            Nền tảng <strong>LexiHub</strong> (<code>lexihub.tech</code>) do{' '}
            <strong>Hộ Kinh Doanh Nguyễn Thanh Tùng 1983</strong> (MSHKD:{' '}
            <code>001083036632</code>, Khu Phố Miếu Thờ, Thôn Lương Châu, Xã Sóc Sơn, Thành Phố Hà Nội) vận hành. Đầu mối liên hệ dữ liệu:{' '}
            <a href="mailto:hello@tvtagency.com" className="text-amber-400 underline">
              hello@tvtagency.com
            </a>{' '}
            hoặc kênh{' '}
            <Link href="/privacy-request" className="text-amber-400 underline">
              /privacy-request
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">2. Tối giản dữ liệu &amp; Không theo dõi hành vi</h2>
          <p>
            LexiHub đã <strong>gỡ bỏ hoàn toàn mã theo dõi hành vi (GA4 / Meta Pixel / TikTok Pixel)</strong> để không thu thập dữ liệu lịch sử hoạt động trực tuyến (dữ liệu cá nhân nhạy cảm theo điểm l khoản 1 Điều 4 NĐ 356/2025/NĐ-CP). Hệ thống chỉ duy trì nhật ký truy cập kỹ thuật tối thiểu để bảo vệ an toàn hạ tầng.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">3. Quyền chủ thể dữ liệu &amp; Thời hạn xử lý (Điều 5 NĐ 356/2025)</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Phản hồi xác nhận tiếp nhận: trong <strong>02 ngày làm việc</strong>.</li>
            <li>Xem / chỉnh sửa / cung cấp dữ liệu: trong <strong>10 ngày</strong> (15 ngày nếu cần phối hợp bên thứ ba).</li>
            <li>Rút lại sự đồng ý / hạn chế xử lý: trong <strong>15 ngày</strong> (20 ngày nếu có bên thứ ba).</li>
            <li>Xóa hoàn toàn dữ liệu cá nhân: trong <strong>20 ngày</strong> (30 ngày nếu có bên thứ ba).</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">4. Bảo mật &amp; Báo cáo sự cố 72 giờ</h2>
          <p>
            Toàn bộ kết nối được mã hóa HTTPS/TLS. Trường hợp phát sinh sự cố dữ liệu có thể gây tổn hại, chúng tôi thực hiện báo cáo tới cơ quan chuyên trách Bộ Công an trong vòng <strong>72 giờ</strong> theo quy định pháp luật.
          </p>
        </section>
      </div>
    </main>
  );
}
