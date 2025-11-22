'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, Users, Award, ChevronRight, CheckCircle, Clock, Target } from 'lucide-react';

export default function Home() {
  const [earnings, setEarnings] = useState(0);
  const [dailyGoal] = useState(5000);
  const [visitors, setVisitors] = useState(0);
  const [conversions, setConversions] = useState(0);

  useEffect(() => {
    const earningsInterval = setInterval(() => {
      setEarnings(prev => {
        const newEarnings = prev + Math.random() * 150 + 50;
        return newEarnings > dailyGoal ? dailyGoal : newEarnings;
      });
    }, 3000);

    const visitorsInterval = setInterval(() => {
      setVisitors(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 5000);

    const conversionsInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        setConversions(prev => prev + 1);
      }
    }, 8000);

    return () => {
      clearInterval(earningsInterval);
      clearInterval(visitorsInterval);
      clearInterval(conversionsInterval);
    };
  }, [dailyGoal]);

  const profitSources = [
    {
      name: 'التسويق بالعمولة',
      nameEn: 'Affiliate Marketing',
      revenue: 2500,
      commission: '15-25%',
      icon: <DollarSign className="w-6 h-6" />,
      description: 'أرباح من Amazon, ClickBank, ShareASale'
    },
    {
      name: 'الإعلانات',
      nameEn: 'Ad Revenue',
      revenue: 1200,
      commission: 'CPM/CPC',
      icon: <Target className="w-6 h-6" />,
      description: 'Google AdSense, Media.net'
    },
    {
      name: 'الخدمات الرقمية',
      nameEn: 'Digital Services',
      revenue: 1800,
      commission: '20-40%',
      icon: <Award className="w-6 h-6" />,
      description: 'استشارات، تصميم، برمجة'
    },
    {
      name: 'المحتوى المدفوع',
      nameEn: 'Premium Content',
      revenue: 800,
      commission: '100%',
      icon: <CheckCircle className="w-6 h-6" />,
      description: 'دورات، كتب إلكترونية، قوالب'
    }
  ];

  const recentActivity = [
    { time: '2 دقائق', action: 'عمولة جديدة من Amazon', amount: 450 },
    { time: '5 دقائق', action: 'نقرة على إعلان AdSense', amount: 120 },
    { time: '12 دقيقة', action: 'بيع دورة تدريبية', amount: 800 },
    { time: '18 دقيقة', action: 'عمولة ClickBank', amount: 350 },
    { time: '25 دقيقة', action: 'استشارة مدفوعة', amount: 600 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-green-500 to-blue-600 p-2 rounded-lg">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">منصة الربح اليومي</h1>
                <p className="text-sm text-gray-600">Daily Profit Platform</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">الأرباح اليوم</p>
              <p className="text-2xl font-bold text-green-600">{earnings.toFixed(0)} دج</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="w-8 h-8 text-green-600" />
              <span className="text-2xl font-bold text-gray-900">{earnings.toFixed(0)}</span>
            </div>
            <p className="text-sm text-gray-600">الأرباح اليومية</p>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(earnings / dailyGoal) * 100}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">الهدف: {dailyGoal} دج</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">{visitors}</span>
            </div>
            <p className="text-sm text-gray-600">الزوار اليوم</p>
            <p className="text-xs text-green-600 mt-2">+{Math.floor(visitors * 0.12)} زائر/ساعة</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle className="w-8 h-8 text-purple-600" />
              <span className="text-2xl font-bold text-gray-900">{conversions}</span>
            </div>
            <p className="text-sm text-gray-600">التحويلات</p>
            <p className="text-xs text-purple-600 mt-2">معدل: {visitors > 0 ? ((conversions / visitors) * 100).toFixed(1) : 0}%</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <Award className="w-8 h-8 text-orange-600" />
              <span className="text-2xl font-bold text-gray-900">{profitSources.length}</span>
            </div>
            <p className="text-sm text-gray-600">مصادر الربح</p>
            <p className="text-xs text-orange-600 mt-2">نشطة ومتنوعة</p>
          </div>
        </div>

        {/* Profit Sources */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">مصادر الأرباح النشطة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {profitSources.map((source, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-br from-green-100 to-blue-100 p-3 rounded-lg">
                      {source.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{source.name}</h3>
                      <p className="text-xs text-gray-500">{source.nameEn}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">{source.revenue} دج</p>
                    <p className="text-xs text-gray-500">{source.commission}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{source.description}</p>
                <button className="mt-3 w-full bg-gradient-to-r from-green-500 to-blue-600 text-white py-2 rounded-lg font-medium hover:shadow-md transition-shadow flex items-center justify-center gap-2">
                  إدارة <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">النشاط الأخير</h2>
            <Clock className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <div>
                    <p className="font-medium text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">منذ {activity.time}</p>
                  </div>
                </div>
                <p className="font-bold text-green-600">+{activity.amount} دج</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Tips */}
        <div className="mt-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-xl shadow-md p-6 text-white">
          <h2 className="text-xl font-bold mb-4">🚀 نصائح لزيادة أرباحك اليومية</h2>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <span>استخدم أدوات SEO لزيادة الزيارات العضوية من محركات البحث</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <span>انشر محتوى قيم على وسائل التواصل الاجتماعي يوميًا</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <span>اختبر عروض مختلفة وركز على الأكثر ربحية</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <span>تابع تحليلات الأداء وقم بالتحسين المستمر</span>
            </li>
          </ul>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            © 2025 منصة الربح اليومي - جميع الحقوق محفوظة
          </p>
        </div>
      </footer>
    </div>
  );
}
