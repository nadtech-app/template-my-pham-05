"use client";

export default function ContactForm() {
  return <form action="mailto:info@nad.com.vn" method="get" className="grid gap-4 rounded-lg bg-white p-5 shadow-sm sm:p-8">
    <h2 className="text-xl font-bold text-stone-900">Gửi liên hệ</h2>
    <input required name="name" placeholder="Họ và tên" className="rounded border border-stone-300 px-4 py-3 text-sm" />
    <input required name="email" type="email" placeholder="Email" className="rounded border border-stone-300 px-4 py-3 text-sm" />
    <input name="phone" type="tel" placeholder="Số điện thoại" className="rounded border border-stone-300 px-4 py-3 text-sm" />
    <textarea required name="message" placeholder="Nội dung" rows={4} className="rounded border border-stone-300 px-4 py-3 text-sm" />
    <button className="justify-self-start rounded bg-pink-700 px-6 py-3 text-sm font-semibold text-white hover:bg-pink-800">Gửi liên hệ</button>
  </form>;
}
