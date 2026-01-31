
import React, { useState, useEffect, Suspense, lazy, useCallback } from 'react';
import Layout from './components/layout/Layout';
import LandingPage from './components/LandingPage';
import AdminLogin from './components/admin/AdminLogin';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import RegistrationForm from './components/RegistrationForm';
import MaintenanceOverlay from './components/MaintenanceOverlay';
import { Student, SiteConfig, Teacher, PendingRegistration, ActivityLog, NewsArticle } from './types';
import { FALLBACK_CONFIG } from './services/ConfigService';
import { fetchStudentsFromSheet, fetchTeachersFromSheet, fetchSettings, fetchPendingRegistrations, fetchActivityLogs, fetchNewsFromSheet } from './services/sheetService';
import { RefreshCw, ArrowRight, ShieldCheck } from 'lucide-react';
import { NotificationProvider, useNotification } from './components/NotificationSystem';

const StudentHub = lazy(() => import('./components/student/StudentHub'));
const SuperAdminDashboard = lazy(() => import('./components/admin/SuperAdminDashboard'));
const TeacherDashboard = lazy(() => import('./components/TeacherDashboard'));
const ParentPortal = lazy(() => import('./components/ParentPortal'));
const MosqueStatus = lazy(() => import('./components/MosqueStatus'));
const SanadGallery = lazy(() => import('./components/SanadGallery'));
const HeritageGallery = lazy(() => import('./components/HeritageGallery'));
const QuranicWaqf = lazy(() => import('./components/QuranicWaqf'));

const AppContent: React.FC = () => {
  const { showNotification } = useNotification();
  const [role, setRole] = useState<'guest' | 'student' | 'teacher' | 'admin' | 'parent'>('guest');
  const [activeSubPage, setActiveSubPage] = useState<'none' | 'mosque' | 'sanad' | 'heritage' | 'waqf'>('none');
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('hafiz_theme') === 'dark');
  
  const [allStudents, setAllStudents] = useState<Student[]>([]);
  const [allTeachers, setAllTeachers] = useState<Teacher[]>([]);
  const [pendingRegs, setPendingRegs] = useState<PendingRegistration[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [config, setConfig] = useState<SiteConfig>(FALLBACK_CONFIG);
  
  const [isLoading, setIsLoading] = useState(true);

  const bootstrap = useCallback(async (isManual = false) => {
    if (!isManual) setIsLoading(true);
    try {
      const [cfg, stds, tchs, regs, logs, newsData] = await Promise.all([
        fetchSettings(),
        fetchStudentsFromSheet(),
        fetchTeachersFromSheet(),
        fetchPendingRegistrations(),
        fetchActivityLogs(),
        fetchNewsFromSheet()
      ]);
      if (cfg) setConfig(cfg);
      setAllStudents(stds || []);
      setAllTeachers(tchs || []);
      setPendingRegs(regs || []);
      setActivityLogs(logs || []);
      setNews(newsData || []);
    } catch (err) {
      showNotification("تعذر الاتصال السحابي، جاري العرض من الذاكرة المؤقتة", "error");
    } finally {
      setIsLoading(false);
    }
  }, [showNotification]);

  useEffect(() => { bootstrap(); }, [bootstrap]);

  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem('hafiz_theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const handleLogout = () => {
    setRole('guest');
    setCurrentUser(null);
    setIsAdminAuthenticated(false);
    setActiveSubPage('none');
    localStorage.removeItem('hafiz_session');
    showNotification("تم تسجيل الخروج بأمان", "info");
  };

  const renderCurrentView = () => {
    if (config.maintenanceMode && role !== 'admin') {
      return <MaintenanceOverlay onAdminAccess={() => setRole('admin')} isDark={isDarkMode} />;
    }

    if (activeSubPage !== 'none' || isRegistering) {
      return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <button 
            onClick={() => { setActiveSubPage('none'); setIsRegistering(false); }}
            className="flex items-center gap-3 px-8 py-4 bg-white dark:bg-slate-800 border-2 rounded-2xl font-black text-xs hover:border-gold transition-all shadow-md group"
          >
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /> العودة للرئيسية
          </button>
          {activeSubPage === 'mosque' && <MosqueStatus isDark={isDarkMode} />}
          {activeSubPage === 'sanad' && <SanadGallery isDark={isDarkMode} />}
          {activeSubPage === 'heritage' && <HeritageGallery isDark={isDarkMode} />}
          {activeSubPage === 'waqf' && <QuranicWaqf isDark={isDarkMode} />}
          {isRegistering && <RegistrationForm onSuccess={() => { setIsRegistering(false); bootstrap(true); }} onCancel={() => setIsRegistering(false)} isDark={isDarkMode} />}
        </div>
      );
    }

    switch (role) {
      case 'admin':
        return !isAdminAuthenticated ? 
          <AdminLogin onAuth={() => setIsAdminAuthenticated(true)} isDark={isDarkMode} /> : 
          <SuperAdminDashboard 
            onLogout={handleLogout} 
            isDark={isDarkMode}
            sharedStudents={allStudents}
            sharedTeachers={allTeachers}
            sharedRegistrations={pendingRegs}
            sharedActivityLogs={activityLogs}
            sharedConfig={config}
            onDataChange={() => bootstrap(true)}
          />;
      case 'student':
        const currentStudent = allStudents.find(s => s.id === currentUser?.id) || currentUser;
        return <StudentHub student={currentStudent} isDark={isDarkMode} onLogout={handleLogout} toggleDark={() => setIsDarkMode(!isDarkMode)} />;
      case 'teacher':
        return <TeacherDashboard teacher={currentUser} students={allStudents.filter(s => s.teacherId === currentUser?.id)} isDark={isDarkMode} />;
      case 'parent':
        return <ParentPortal student={currentUser} isDark={isDarkMode} onLogout={handleLogout} />;
      default:
        return (
          <LandingPage 
            config={config} 
            news={news} 
            allStudents={allStudents}
            studentCount={allStudents.length}
            isSheetConnected={allStudents.length > 0}
            onStudentLogin={(id, pass) => {
              const s = allStudents.find(x => x.id === id && x.password === pass);
              if (s) { setCurrentUser(s); setRole('student'); showNotification(`أهلاً بك يا ${s.name.split(' ')[0]}`, "success"); }
              else showNotification("بيانات الدخول غير صحيحة", "error");
            }}
            onTeacherLogin={(email, pass) => {
              const t = allTeachers.find(x => x.email === email && x.password === pass);
              if (t) { setCurrentUser(t); setRole('teacher'); showNotification(`أهلاً بك شيخنا الفاضل`, "success"); }
              else showNotification("بيانات المحفظ غير صحيحة", "error");
            }}
            onParentLogin={(phone, sid) => {
              const s = allStudents.find(x => x.id === sid && x.parentPhone.includes(phone));
              if (s) { setCurrentUser(s); setRole('parent'); showNotification("متابعة رحلة الابن", "info"); }
              else showNotification("البيانات غير مطابقة لسجلاتنا", "error");
            }}
            onAdminLogin={() => setRole('admin')}
            onRegisterClick={() => setIsRegistering(true)}
            onDonateClick={() => setActiveSubPage('waqf')}
            onSanadClick={() => setActiveSubPage('sanad')}
            onHeritageClick={() => setActiveSubPage('heritage')}
            isDark={isDarkMode}
          />
        );
    }
  };

  return (
    <Layout 
      isDark={isDarkMode} toggleDark={() => setIsDarkMode(!isDarkMode)} 
      announcement={config.showAnnouncement ? config.announcement : ''}
      siteTitle={config.siteTitle} logoUrl={config.logoUrl}
      hideHeader={role === 'admin' || (role === 'student' && activeSubPage === 'none')}
      onWaqfClick={() => setActiveSubPage('waqf')}
      onHomeClick={() => { setActiveSubPage('none'); setIsRegistering(false); }}
      onRefresh={() => bootstrap(true)}
      isRefreshing={isLoading}
    >
      <Suspense fallback={<div className="h-screen flex flex-col items-center justify-center gap-6"><RefreshCw className="animate-spin text-gold w-16 h-16" /><p className="font-black text-slate-400 text-xs uppercase tracking-widest">جاري المزامنة السيادية...</p></div>}>
        {renderCurrentView()}
      </Suspense>
      <PWAInstallPrompt />
    </Layout>
  );
};

const App: React.FC = () => (
  <NotificationProvider>
    <AppContent />
  </NotificationProvider>
);

export default App;
