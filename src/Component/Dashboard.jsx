import React from "react";

const stats = [
  { id: 1, title: "Users", count: 1200 },
  { id: 2, title: "Orders", count: 150 },
  { id: 3, title: "Revenue", count: 5000 },
  { id: 4, title: "Products", count: 340 },
  { id: 5, title: "Categories", count: 28 },
  { id: 6, title: "Reviews", count: 890 },
  { id: 7, title: "Subscribers", count: 4200 },
  { id: 8, title: "Refunds", count: 37 },
  { id: 9, title: "Discounts", count: 65 },
  { id: 10, title: "Pending Orders", count: 22 },
  { id: 11, title: "Delivered Orders", count: 118 },
  { id: 12, title: "Cancelled Orders", count: 10 },
  { id: 13, title: "New Signups Today", count: 54 },
  { id: 14, title: "Active Sessions", count: 312 },
  { id: 15, title: "Support Tickets", count: 19 },
  { id: 16, title: "Resolved Tickets", count: 74 },
  { id: 17, title: "Wishlist Items", count: 630 },
  { id: 18, title: "Vendors", count: 45 },
];

const Dashboard = () => {
  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
        Dashboard
      </h2>

      <div className="flex flex-wrap gap-4 sm:gap-6 justify-center sm:justify-start">
        {stats.map((s) => {
          return (
            <div
              key={s.id}
              className={`w-full sm:w-[48%] lg:w-[31%] xl:w-[23%] rounded-2xl shadow-lg p-5 text-white transition hover:scale-105 ${
                s.title === "Users"
                  ? "bg-blue-500"
                  : s.title === "Orders"
                    ? "bg-green-500"
                    : s.title === "Revenue"
                      ? "bg-yellow-500"
                      : s.title === "Products"
                        ? "bg-purple-500"
                        : s.title === "Categories"
                          ? "bg-pink-500"
                          : s.title === "Reviews"
                            ? "bg-indigo-500"
                            : s.title === "Subscribers"
                              ? "bg-red-500"
                              : s.title === "Refunds"
                                ? "bg-orange-500"
                                : s.title === "Discounts"
                                  ? "bg-teal-500"
                                  : s.title === "Pending Orders"
                                    ? "bg-amber-500"
                                    : s.title === "Delivered Orders"
                                      ? "bg-emerald-500"
                                      : s.title === "Cancelled Orders"
                                        ? "bg-rose-500"
                                        : s.title === "New Signups Today"
                                          ? "bg-cyan-500"
                                          : s.title === "Active Sessions"
                                            ? "bg-violet-500"
                                            : s.title === "Support Tickets"
                                              ? "bg-fuchsia-500"
                                              : s.title === "Resolved Tickets"
                                                ? "bg-lime-500"
                                                : s.title === "Wishlist Items"
                                                  ? "bg-sky-500"
                                                  : s.title === "Vendors"
                                                    ? "bg-stone-500"
                                                    : "bg-gray-500"
              }`}
            >
              <h3 className="text-base sm:text-lg font-semibold">{s.title}</h3>

              <p className="text-3xl sm:text-4xl font-bold mt-4">{s.count}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
