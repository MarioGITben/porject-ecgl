// src/components/admin_panel/DashboardContent.jsx
import React from "react";
import { Users, FileText, DollarSign, BookOpen, Clock } from "lucide-react";
import Sidebar from "./sidebar";

const DashboardContent = () => {
  // Dummy data for demonstration
  const stats = [
    {
      label: "Total Students",
      value: "2,500",
      icon: Users,
      color: "bg-blue-100 text-blue-800",
    },
    {
      label: "New Applications (Today)",
      value: "45",
      icon: FileText,
      color: "bg-green-100 text-green-800",
    },
    {
      label: "Pending Payments",
      value: "₱ 150,000",
      icon: DollarSign,
      color: "bg-red-100 text-red-800",
    },
    {
      label: "Active Courses",
      value: "25",
      icon: BookOpen,
      color: "bg-purple-100 text-purple-800",
    },
  ];

  const recentActivities = [
    {
      type: "Application",
      description: "John Doe submitted a new application for BSIT.",
      time: "5 mins ago",
      color: "text-green-600",
    },
    {
      type: "Enrollment",
      description: "Jane Smith enrolled in BSHM Section A.",
      time: "30 mins ago",
      color: "text-blue-600",
    },
    {
      type: "Payment",
      description: "Michael Brown made a payment of ₱5,000.",
      time: "1 hour ago",
      color: "text-purple-600",
    },
    {
      type: "Update",
      description: 'Course "BSIT" details updated by Registrar.',
      time: "3 hours ago",
      color: "text-yellow-600",
    },
  ];

  return (
    <>
      <div className=" lg:ml-76 flex-1 p-8 bg-gray-100 min-h-screen">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Dashboard Overview
        </h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 flex items-center space-x-4"
              >
                <div className={`p-3 rounded-full ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {stat.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activities */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Recent Activities
            </h2>
            <ul className="divide-y divide-gray-200">
              {recentActivities.map((activity, index) => (
                <li key={index} className="py-3 flex items-start">
                  <Clock className="h-5 w-5 text-gray-400 mr-3 mt-1" />
                  <div>
                    <p className="text-gray-800 text-base">
                      <span className={`font-medium ${activity.color}`}>
                        {activity.type}:
                      </span>{" "}
                      {activity.description}
                    </p>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </li>
              ))}
              <li className="py-3 text-center">
                <a
                  href="/admin/reports/activity"
                  className="text-blue-600 hover:underline text-sm"
                >
                  View All Activities
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links / Enrollment Progress */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Enrollment Progress
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-gray-700">
                <span>Applications Submitted</span>
                <span className="font-medium">1,200</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-blue-600 h-2.5 rounded-full"
                  style={{ width: "80%" }}
                ></div>
              </div>

              <div className="flex justify-between items-center text-gray-700 pt-4">
                <span>Applications Approved</span>
                <span className="font-medium">950</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-green-600 h-2.5 rounded-full"
                  style={{ width: "63%" }}
                ></div>
              </div>

              <div className="flex justify-between items-center text-gray-700 pt-4">
                <span>Students Enrolled</span>
                <span className="font-medium">750</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-purple-600 h-2.5 rounded-full"
                  style={{ width: "50%" }}
                ></div>
              </div>
            </div>
            <div className="mt-6 text-center">
              <a
                href="/admin/reports/enrollment"
                className="text-blue-600 hover:underline text-sm"
              >
                View Detailed Reports
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardContent;
