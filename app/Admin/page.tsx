"use client";

import {
  Home,
  ShoppingCart,
  Package,
  DollarSign,
  Settings,
  LogOut,
} from "lucide-react";

export default function Page() {
  // Dummy products
  const products = [
    {
      id: "ARF2283",
      client: "Mr. Richard",
      product: "Samsung Mobile — M12",
      quantity: 12,
      price: "$300",
      status: "Delivered",
      date: "12/12/22",
    },
    {
      id: "XR 2285",
      client: "Mr. Milton",
      product: "Xiaomi Redmi Note 5",
      quantity: 9,
      price: "$250",
      status: "Delivered",
      date: "12/12/22",
    },
    {
      id: "SMZ16754",
      client: "Mr. John Kent",
      product: "Symphony Mobile Z6",
      quantity: 20,
      price: "$200",
      status: "Delivered",
      date: "12/12/22",
    },
  ];

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR */}
      <div className="w-64 bg-[#0f172a] text-white p-5 flex flex-col">
        <h2 className="text-2xl font-bold mb-8">Dashboard</h2>

        <nav className="space-y-3">
          <SidebarItem label="Home" icon={<Home size={20} />} />
          <SidebarItem label="Orders" icon={<ShoppingCart size={20} />} />
          <SidebarItem label="Product List" icon={<Package size={20} />} active />
          <SidebarItem label="Earnings" icon={<DollarSign size={20} />} />
          <SidebarItem label="Settings" icon={<Settings size={20} />} />
        </nav>

        <div className="mt-auto">
          <SidebarItem label="Log Out" icon={<LogOut size={20} />} />
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold">Product List</h1>

        {/* STATS */}
        <div className="grid grid-cols-4 gap-4 my-8">
          <StatCard title="Budget" value="$24k" />
          <StatCard title="Total Customers" value="1.6k" />
          <StatCard title="Task Progress" value="75.5%" />
          <StatCard title="Total Profit" value="$23k" />
        </div>

        {/* TABLE */}
        <div className="bg-white p-6 shadow rounded-lg">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-gray-600">
                <th className="p-3">ID</th>
                <th className="p-3">Client Name</th>
                <th className="p-3">Product</th>
                <th className="p-3">Qty</th>
                <th className="p-3">Price</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>

            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{p.id}</td>
                  <td className="p-3">{p.client}</td>
                  <td className="p-3">{p.product}</td>
                  <td className="p-3">{p.quantity}</td>
                  <td className="p-3">{p.price}</td>
                  <td className="p-3">{p.status}</td>
                  <td className="p-3">{p.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

/* ----------------------------
   COMPONENTS (Inside same file)
----------------------------- */

function SidebarItem({
  label,
  icon,
  active,
}: {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer
      ${active ? "bg-white text-black" : "hover:bg-gray-700"}`}
    >
      {icon}
      <span>{label}</span>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="p-5 bg-white shadow rounded-lg">
      <p className="text-gray-600">{title}</p>
      <h3 className="text-2xl font-bold">{value}</h3>
    </div>
  );
}
