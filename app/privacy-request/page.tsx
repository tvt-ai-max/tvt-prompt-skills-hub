'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function PrivacyRequestPage() {
  const [requestType, setRequestType] = useState('delete');
  const [identifier, setIdentifier] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-14 text-slate-300">
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-amber-400">
        QUYỀN CHỦ THỂ DỮ LIỆU (ĐIỀU 5 NĐ 356/2025/NĐ-CP)
      </p>
      <h1 className="mb-3 text-3xl font-bold text-white">
        Yêu Cầu Quyền Về Dữ Liệu Cá Nhân
      </h1>
      <p className="mb-8 text-sm text-slate-400 leading-relaxed">
        Theo Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15, Hộ Kinh Doanh Nguyễn Thanh Tùng 1983 (MSHKD: 001083036632) phản hồi tiếp nhận trong{' '}
        <strong className="text-white">02 ngày làm việc</strong>; xem/sửa trong <strong className="text-white">10 ngày</strong>; rút đồng ý/hạn chế trong{' '}
        <strong className="text-white">15 ngày</strong> và xóa dữ liệu trong <strong className="text-white">20 ngày</strong>.
      </p>

      {submitted ? (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-sm text-emerald-200">
          Đã ghi nhận yêu cầu. Đội ngũ vận hành sẽ xác thực và phản hồi chính thức trong vòng 02 ngày làm việc (hoặc gửi trực tiếp tới{' '}
          <a href="mailto:hello@tvtagency.com" className="text-amber-400 underline">
            hello@tvtagency.com
          </a>
          ).
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-white/10 bg-slate-900/60 p-6">
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Loại yêu cầu
            </label>
            <select
              value={requestType}
              onChange={(e) => setRequestType(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white"
            >
              <option value="delete">Xóa hoàn toàn dữ liệu cá nhân (20 ngày)</option>
              <option value="withdraw">Rút lại sự đồng ý / Hạn chế xử lý (15 ngày)</option>
              <option value="access">Xem / Yêu cầu cung cấp dữ liệu cá nhân (10 ngày)</option>
              <option value="rectify">Chỉnh sửa dữ liệu cá nhân (10 ngày)</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Email hoặc SĐT liên hệ *
            </label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="email@cuaban.com"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Ghi chú bổ sung (tùy chọn)
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400 transition"
          >
            Gửi yêu cầu quyền riêng tư
          </button>
        </form>
      )}
      <p className="mt-6 text-xs text-slate-400">
        <Link href="/privacy" className="text-amber-400 underline">
          Xem Chính sách bảo mật
        </Link>{' '}
        ·{' '}
        <Link href="/terms" className="text-slate-200 underline">
          Điều khoản sử dụng
        </Link>
      </p>
    </main>
  );
}
