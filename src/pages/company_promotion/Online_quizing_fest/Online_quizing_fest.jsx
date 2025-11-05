import React, { useState } from "react";
import { Settings, ChevronDown } from "lucide-react"; // Importing settings icon

export default function Online_quizing_fest() {
    const quizData = [
        {
            icon: "🏆",
            title: "INR 1,00,000+",
            description: "Prizes (Participation Certificate)",
        },
        {
            icon: "❓",
            title: "60",
            description: "Quiz Organisers",
        },
        {
            icon: "📝",
            title: "39,261",
            description: "Registered Participants",
        },
    ];

    const cards = [
        { title: "Mail Metrics Receive", img: "/img1.png" },
        { title: "Mail Metrics Send", img: "/img2.png" },
        { title: "Mail Metrics Archive", img: "/img3.png" },
        { title: "Mail Metrics Insights", img: "/img4.png" },
        { title: "Mail Metrics Receive", img: "/img1.png" },
        { title: "Mail Metrics Send", img: "/img2.png" },
        { title: "Mail Metrics Archive", img: "/img3.png" },
        { title: "Mail Metrics Insights", img: "/img4.png" },
    ];


    const orders = [
        { id: "#2632", name: "Brooklyn Zoe", address: "302 Snider Street, RUTLAND, VT, 05701", date: "31 Jul 2020", amount: "$64.00", status: "Pending", img: "https://i.pravatar.cc/40?img=1" },
        { id: "#2633", name: "John McCormick", address: "1096 Wiseman Street, CALMAR, IA, 52132", date: "01 Aug 2020", amount: "$35.00", status: "Dispatch", img: "https://i.pravatar.cc/40?img=2" },
        { id: "#2634", name: "Sandra Pugh", address: "1840 Thorn Street, SALE CITY, GA, 98105", date: "02 Aug 2020", amount: "$74.00", status: "Completed", img: "https://i.pravatar.cc/40?img=3" },
        { id: "#2635", name: "Vernie Hart", address: "3898 Oak Drive, DOVER, DE, 19905", date: "02 Aug 2020", amount: "$82.00", status: "Pending", img: "https://i.pravatar.cc/40?img=4" },
        { id: "#2636", name: "Mark Clark", address: "1915 Augusta Park, NASSAU, NY, 12062", date: "03 Aug 2020", amount: "$39.00", status: "Dispatch", img: "https://i.pravatar.cc/40?img=5" },
        { id: "#2637", name: "Rebekah Foster", address: "3445 Park Boulevard, BIOLA, CA, 93606", date: "03 Aug 2020", amount: "$67.00", status: "Pending", img: "https://i.pravatar.cc/40?img=6" },
        { id: "#2637", name: "Rebekah Foster", address: "3445 Park Boulevard, BIOLA, CA, 93606", date: "03 Aug 2020", amount: "$67.00", status: "Pending", img: "https://i.pravatar.cc/40?img=6" },
        { id: "#2637", name: "Rebekah Foster", address: "3445 Park Boulevard, BIOLA, CA, 93606", date: "03 Aug 2020", amount: "$67.00", status: "Pending", img: "https://i.pravatar.cc/40?img=6" },
        { id: "#2637", name: "Rebekah Foster", address: "3445 Park Boulevard, BIOLA, CA, 93606", date: "03 Aug 2020", amount: "$67.00", status: "Pending", img: "https://i.pravatar.cc/40?img=6" },
        { id: "#2637", name: "Rebekah Foster", address: "3445 Park Boulevard, BIOLA, CA, 93606", date: "03 Aug 2020", amount: "$67.00", status: "Pending", img: "https://i.pravatar.cc/40?img=6" },
        { id: "#2637", name: "Rebekah Foster", address: "3445 Park Boulevard, BIOLA, CA, 93606", date: "03 Aug 2020", amount: "$67.00", status: "Pending", img: "https://i.pravatar.cc/40?img=6" },
    ];

    

    const PaginatedTable = () => {
        const [currentPage, setCurrentPage] = useState(1);
        const rowsPerPage = 10;

        // Pagination logic
        const startIndex = (currentPage - 1) * rowsPerPage;
        const selectedRows = orders.slice(startIndex, startIndex + rowsPerPage);

        return (
            <>
                <section>
                    <img src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364424/festival2_dm6qbd.jpg" alt="Festival" />
                </section>

                <div className="text-center py-10 bg-white">
                    <h2 className="text-3xl font-bold text-gray-900">
                        World's Biggest Online Quizzing Festival Is Back!
                    </h2>
                    <p className="text-gray-600 mt-2">
                        Register only once and choose from a set of 60 exciting quizzes, the ones you want to play.
                    </p>

                    <button className="mt-6 px-6 py-2 cursor-pointer bg-[#0069A8] text-white rounded-[50px] text-sm">
                        Leaderboard
                    </button>

                    <div className="flex justify-center gap-6 mt-8">
                        {quizData.map((item, index) => (
                            <div key={index} className="bg-white shadow-md rounded-xl p-6 flex items-center w-64">
                                <div className="text-4xl">{item.icon}</div>
                                <div className="ml-3">
                                    <h3 className="text-xl font-bold mt-2">{item.title}</h3>
                                    <p className="text-gray-500 text-[12px]">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-6 bg-gray-100 min-h-screen flex flex-col items-center">
                    <div className="bg-white shadow-md rounded-lg w-[80%]">
                        <div className="overflow-hidden px-9 py-9">
                            {selectedRows.map((order) => (
                                <div
                                    key={order.id}
                                    className="flex items-center justify-between p-4 border bg-white rounded-2xl hover:bg-blue-600 hover:text-white cursor-pointer  transition mb-2 last:mb-0">
                                    <div className="flex items-center gap-4">
                                        <img src={order.img} alt={order.name} className="w-10 h-10 rounded-full" />
                                        <span className="font-bold">{order.id}</span>
                                        <span className="font-semibold">{order.name}</span>
                                        <span className="text-sm">{order.address}</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-sm">{order.date}</span>
                                        <span className="font-bold">{order.amount}</span>
                                        <span className={`${[order.status]} text-sm`}>{order.status}</span>
                                        <span className="text-sm">{<Settings />}</span>
                                        <span className="text-sm">{<ChevronDown />}</span>
                                    </div>
                                </div>

                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="flex justify-center gap-2 p-4">
                            <button
                                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                className="px-3 py-1 bg-gray-300 rounded"
                            >
                                ◀
                            </button>
                            {[...Array(Math.ceil(orders.length / rowsPerPage))].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`px-3 py-1 ${currentPage === i + 1 ? "bg-[#0069A8] text-white" : "bg-gray-300"} rounded`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                            <button
                                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, Math.ceil(orders.length / rowsPerPage)))}
                                className="px-3 py-1 bg-gray-300 rounded"
                            >
                                ▶
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-gray-100 ">
                    {cards.map((card, index) => (
                        <div key={index} className="bg-white rounded-2xl shadow-lg p-6 relative hover:shadow-xl transition">
                            <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-indigo-500 p-2 rounded-full shadow-md">
                                <span className="text-white text-lg font-bold">⚡</span>
                            </div>
                            <h2 className="font-semibold text-lg text-gray-700">{card.title}</h2>
                            <p className="text-gray-500 text-sm mt-2">
                                Body of text as a list of heads your future showcase in any flex showing long styles.
                            </p>
                            <img src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364006/trophy_1_rqumi0.png" alt={card.title} className="w-24  mx-auto mt-4" />
                        </div>
                    ))}
                </div>
            </>
        );
    };

    return <PaginatedTable />;
}
