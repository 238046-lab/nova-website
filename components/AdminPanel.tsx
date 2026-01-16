import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { Id } from "../../convex/_generated/dataModel";

interface AdminPanelProps {
  onClose: () => void;
}

export default function AdminPanel({ onClose }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<"messages" | "projects" | "services">("messages");
  const stats = useQuery(api.admin.getStats);
  const messages = useQuery(api.contact.list);
  const projects = useQuery(api.projects.list);
  const services = useQuery(api.services.list);
  
  const updateStatus = useMutation(api.contact.updateStatus);
  const deleteMessage = useMutation(api.contact.deleteMessage);
  const deleteProject = useMutation(api.admin.deleteProject);
  const deleteService = useMutation(api.admin.deleteService);

  const handleStatusChange = async (id: Id<"contactMessages">, status: string) => {
    try {
      await updateStatus({ id, status });
      toast.success("تم تحديث الحالة بنجاح");
    } catch (error) {
      toast.error("حدث خطأ أثناء تحديث الحالة");
    }
  };

  const handleDeleteMessage = async (id: Id<"contactMessages">) => {
    if (confirm("هل أنت متأكد من حذف هذه الرسالة؟")) {
      try {
        await deleteMessage({ id });
        toast.success("تم حذف الرسالة بنجاح");
      } catch (error) {
        toast.error("حدث خطأ أثناء حذف الرسالة");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-[Tajawal]">
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h1 className="text-lg font-bold text-gray-900">لوحة التحكم</h1>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900 font-medium"
            >
              العودة للموقع
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">إجمالي الرسائل</p>
                <p className="text-2xl font-bold text-gray-900">{stats?.totalMessages || 0}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">رسائل جديدة</p>
                <p className="text-2xl font-bold text-green-600">{stats?.newMessages || 0}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">المشاريع</p>
                <p className="text-2xl font-bold text-gray-900">{stats?.totalProjects || 0}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">الخدمات</p>
                <p className="text-2xl font-bold text-gray-900">{stats?.totalServices || 0}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-100">
          <div className="border-b border-gray-200">
            <div className="flex gap-4 px-6">
              <button
                onClick={() => setActiveTab("messages")}
                className={`py-4 px-2 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === "messages"
                    ? "border-blue-900 text-blue-900"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                الرسائل ({messages?.length || 0})
              </button>
              <button
                onClick={() => setActiveTab("projects")}
                className={`py-4 px-2 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === "projects"
                    ? "border-blue-900 text-blue-900"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                المشاريع ({projects?.length || 0})
              </button>
              <button
                onClick={() => setActiveTab("services")}
                className={`py-4 px-2 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === "services"
                    ? "border-blue-900 text-blue-900"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                الخدمات ({services?.length || 0})
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === "messages" && (
              <div className="space-y-4">
                {messages && messages.length > 0 ? (
                  messages.map((message) => (
                    <div key={message._id} className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-bold text-gray-900 text-base mb-1">{message.name}</h3>
                          <p className="text-sm text-gray-600">{message.email}</p>
                          {message.phone && <p className="text-sm text-gray-600">{message.phone}</p>}
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            value={message.status}
                            onChange={(e) => handleStatusChange(message._id, e.target.value)}
                            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                          >
                            <option value="جديد">جديد</option>
                            <option value="قيد المعالجة">قيد المعالجة</option>
                            <option value="مكتمل">مكتمل</option>
                          </select>
                          <button
                            onClick={() => handleDeleteMessage(message._id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div className="mb-3">
                        <span className="text-sm font-semibold text-gray-700">الخدمة: </span>
                        <span className="text-sm text-gray-600">{message.service}</span>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">{message.message}</p>
                      <div className="mt-3 text-xs text-gray-500">
                        {new Date(message._creationTime).toLocaleString("ar-SA")}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    لا توجد رسائل حالياً
                  </div>
                )}
              </div>
            )}

            {activeTab === "projects" && (
              <div className="text-center py-12 text-gray-500">
                إدارة المشاريع قريباً
              </div>
            )}

            {activeTab === "services" && (
              <div className="text-center py-12 text-gray-500">
                إدارة الخدمات قريباً
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
