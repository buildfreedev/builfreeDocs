import { Window, Title, Table } from "./MockUI";

// Screens for the payment videos: Razorpay's window and the BuildFree Orders tab.

export const RazorpayWindow = () => (
  <div className="light-scope flex h-full items-center justify-center bg-slate-900/70 text-[12px]">
    <div className="w-72 overflow-hidden rounded-lg bg-white shadow-2xl">
      <div className="bg-blue-700 p-3 text-white">
        <p className="font-semibold">Sweet Crumbs Bakery</p>
        <p className="text-lg font-bold">₹450</p>
      </div>
      <div className="space-y-2 p-3">
        <p className="text-[11px] text-slate-500">Filled in for you (prefill)</p>
        <div className="rounded border border-slate-200 px-2 py-1">Rahul Verma</div>
        <div className="rounded border border-slate-200 px-2 py-1">rahul@mail.com</div>
        <p className="pt-1 text-[11px] text-slate-500">Pay with</p>
        {["UPI", "Cards", "Net banking", "Wallet"].map((m, i) => (
          <div
            key={m}
            data-target={i === 0 ? "rzp-upi" : undefined}
            className={`rounded border px-2 py-1.5 ${i === 0 ? "border-blue-600 bg-blue-50 font-medium" : "border-slate-200"}`}
          >
            {m}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const ShopOrders = () => (
  <Window active="Projects">
    <p className="text-[11px] text-slate-400">Sweet Crumbs Website / Orders</p>
    <Title sub="Updated automatically by the Razorpay webhook">Orders</Title>
    <Table
      cols={["Customer", "Product", "Amount", "Payment"]}
      rows={[
        ["Rahul Verma", "Chocolate Truffle Cake", "₹450", "✅ CAPTURED"],
        ["Meera Iyer", "Butter Cookies", "₹180", "⏳ PENDING"],
        ["Anita Joseph", "3-tier Wedding Cake", "₹6,500", "❌ FAILED"],
      ]}
      highlight={0}
    />
  </Window>
);
