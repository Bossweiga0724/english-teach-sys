import React, { useState, useEffect, useMemo } from 'react';
import { 
  BookOpen, 
  LayoutDashboard, 
  Heart, 
  Trophy, 
  Search, 
  ChevronRight, 
  CheckCircle, 
  PlayCircle,
  Star,
  Clock,
  Menu,
  X
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Lesson, UserProgress, Difficulty, Category } from './types.ts';
import { MOCK_LESSONS } from './constants.ts';
import { AITutor } from './components/AITutor.tsx';
import { InteractiveMascot } from './components/InteractiveMascot.tsx';

// --- View Definitions ---
type View = 'dashboard' | 'courses' | 'favorites' | 'lesson';

// --- Main App Component ---
export default function App() {
  // State
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mascotMood, setMascotMood] = useState<'neutral' | 'happy' | 'thinking'>('neutral');

  // Persistence (Simulated with localStorage for this demo)
  const [userProgress, setUserProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('linguaFlowProgress');
    return saved ? JSON.parse(saved) : {
      completedLessonIds: [],
      favoriteLessonIds: [],
      totalPoints: 0,
      streakDays: 3,
      lastLoginDate: new Date().toISOString()
    };
  });

  useEffect(() => {
    localStorage.setItem('linguaFlowProgress', JSON.stringify(userProgress));
  }, [userProgress]);

  // Derived State
  const activeLesson = useMemo(() => 
    MOCK_LESSONS.find(l => l.id === selectedLessonId), 
  [selectedLessonId]);

  const stats = useMemo(() => {
    const completedCount = userProgress.completedLessonIds.length;
    const totalLessons = MOCK_LESSONS.length;
    const progressPercent = Math.round((completedCount / totalLessons) * 100);
    
    // Mock chart data
    const chartData = [
      { name: 'Mon', minutes: 20 },
      { name: 'Tue', minutes: 45 },
      { name: 'Wed', minutes: 30 },
      { name: 'Thu', minutes: 60 },
      { name: 'Fri', minutes: userProgress.totalPoints > 0 ? 50 : 0 }, // Dynamic-ish
      { name: 'Sat', minutes: 0 },
      { name: 'Sun', minutes: 0 },
    ];

    return { completedCount, totalLessons, progressPercent, chartData };
  }, [userProgress]);

  // Handlers
  const handleNavigate = (view: View, lessonId?: string) => {
    setCurrentView(view);
    if (lessonId) setSelectedLessonId(lessonId);
    setSidebarOpen(false); // Close mobile sidebar on nav
  };

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setUserProgress(prev => {
      const isFav = prev.favoriteLessonIds.includes(id);
      return {
        ...prev,
        favoriteLessonIds: isFav 
          ? prev.favoriteLessonIds.filter(fid => fid !== id)
          : [...prev.favoriteLessonIds, id]
      };
    });
  };

  const completeLesson = (lesson: Lesson) => {
    if (userProgress.completedLessonIds.includes(lesson.id)) return;

    setUserProgress(prev => ({
      ...prev,
      completedLessonIds: [...prev.completedLessonIds, lesson.id],
      totalPoints: prev.totalPoints + lesson.points
    }));
    
    // Trigger Mascot Celebration
    setMascotMood('happy');
    setTimeout(() => setMascotMood('neutral'), 3000);
  };

  // --- Sub-Components (Inline for single-file integration ease where appropriate) ---

  const SidebarItem = ({ icon: Icon, label, view, active }: { icon: any, label: string, view: View, active: boolean }) => (
    <button
      onClick={() => handleNavigate(view)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        active 
          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
          : 'text-slate-600 hover:bg-white hover:text-indigo-600'
      }`}
    >
      <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-slate-400 group-hover:text-indigo-600'}`} />
      <span className="font-medium">{label}</span>
    </button>
  );

  const CourseCard = ({ lesson }: { lesson: Lesson }) => {
    const isCompleted = userProgress.completedLessonIds.includes(lesson.id);
    const isFavorite = userProgress.favoriteLessonIds.includes(lesson.id);

    return (
      <div 
        onClick={() => handleNavigate('lesson', lesson.id)}
        className="group bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="flex justify-between items-start mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase ${
            lesson.difficulty === Difficulty.BEGINNER ? 'bg-green-100 text-green-700' :
            lesson.difficulty === Difficulty.INTERMEDIATE ? 'bg-yellow-100 text-yellow-700' :
            'bg-red-100 text-red-700'
          }`}>
            {lesson.difficulty}
          </span>
          <button 
            onClick={(e) => toggleFavorite(lesson.id, e)}
            className={`p-2 rounded-full transition-colors ${isFavorite ? 'text-rose-500 bg-rose-50' : 'text-slate-300 hover:bg-slate-50'}`}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">{lesson.title}</h3>
        <p className="text-slate-500 text-sm mb-4 line-clamp-2">{lesson.description}</p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center text-slate-400 text-xs gap-3">
             <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {lesson.estimatedMinutes} min</span>
             <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {lesson.points} pts</span>
          </div>
          {isCompleted ? (
            <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
              <CheckCircle className="w-5 h-5" /> Done
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <ChevronRight className="w-5 h-5" />
            </div>
          )}
        </div>
      </div>
    );
  };

  // --- Views ---

  const DashboardView = () => (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl p-8 text-white flex items-center justify-between relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-lg">
          <h1 className="text-3xl font-bold mb-2">Welcome back, Learner! 👋</h1>
          <p className="text-indigo-100 mb-6">You're on a {userProgress.streakDays}-day streak. Keep up the momentum!</p>
          <button 
            onClick={() => handleNavigate('courses')}
            className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-lg"
          >
            Continue Learning
          </button>
        </div>
        
        {/* Mascot */}
        <div className="hidden md:block relative z-10 mr-10">
           <InteractiveMascot mood={mascotMood} />
        </div>

        {/* Decor */}
        <div className="absolute right-0 top-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
        <div className="absolute left-0 bottom-0 w-48 h-48 bg-black opacity-10 rounded-full translate-y-1/3 -translate-x-1/3 blur-2xl" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Lessons Completed</p>
            <p className="text-2xl font-bold text-slate-800">{stats.completedCount} <span className="text-sm font-normal text-slate-400">/ {stats.totalLessons}</span></p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-4 bg-amber-50 text-amber-600 rounded-xl">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Total Points</p>
            <p className="text-2xl font-bold text-slate-800">{userProgress.totalPoints}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-4 bg-rose-50 text-rose-600 rounded-xl">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Favorites Saved</p>
            <p className="text-2xl font-bold text-slate-800">{userProgress.favoriteLessonIds.length}</p>
          </div>
        </div>
      </div>

      {/* Activity Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Learning Activity (Minutes)</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.chartData}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip 
                cursor={{fill: '#f1f5f9'}}
                contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
              />
              <Bar dataKey="minutes" radius={[4, 4, 0, 0]}>
                {stats.chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.minutes > 0 ? '#6366f1' : '#e2e8f0'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const CoursesView = () => {
    const [filter, setFilter] = useState<Category | 'All'>('All');
    
    const filteredLessons = MOCK_LESSONS.filter(l => 
      filter === 'All' || l.category === filter
    );

    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Course Library</h2>
            <p className="text-slate-500">Explore lessons tailored to your needs.</p>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
             <button 
               onClick={() => setFilter('All')}
               className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${filter === 'All' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
             >
               All
             </button>
             {Object.values(Category).map(cat => (
               <button 
                 key={cat}
                 onClick={() => setFilter(cat)}
                 className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${filter === cat ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
               >
                 {cat}
               </button>
             ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map(lesson => (
            <CourseCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </div>
    );
  };

  const FavoritesView = () => {
    const favorites = MOCK_LESSONS.filter(l => userProgress.favoriteLessonIds.includes(l.id));
    
    return (
       <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Your Favorites</h2>
          <p className="text-slate-500">Review difficult points and saved lessons.</p>
        </div>
        
        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 bg-white rounded-2xl border border-dashed border-slate-300">
            <Heart className="w-12 h-12 text-slate-300 mb-4" />
            <p className="text-slate-500">No favorites yet. Start learning to save items!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map(lesson => (
              <CourseCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        )}
      </div>
    );
  };

  const LessonDetailView = () => {
    if (!activeLesson) return null;
    const isCompleted = userProgress.completedLessonIds.includes(activeLesson.id);

    return (
      <div className="max-w-4xl mx-auto animate-slide-up pb-20">
        <button 
          onClick={() => handleNavigate('courses')}
          className="mb-6 flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
             <ChevronRight className="w-5 h-5 rotate-180" />
          </div>
          Back to Courses
        </button>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="p-8 border-b border-slate-100 bg-slate-50/50">
             <div className="flex justify-between items-start">
               <div>
                  <div className="flex gap-2 mb-3">
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider">{activeLesson.category}</span>
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wider">{activeLesson.difficulty}</span>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">{activeLesson.title}</h1>
                  <p className="text-lg text-slate-600">{activeLesson.description}</p>
               </div>
               <div className="hidden md:block">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-slate-100">
                     <span className="text-2xl font-bold text-indigo-600">{activeLesson.points}</span>
                  </div>
                  <p className="text-xs text-center mt-1 text-slate-400">Points</p>
               </div>
             </div>
          </div>

          <div className="p-8 md:p-12 prose prose-indigo max-w-none prose-headings:font-bold prose-headings:text-slate-800 prose-p:text-slate-600">
            {/* Using dangerouslySetInnerHTML for mock content structure. In real app, perform sanitization. */}
            <div dangerouslySetInnerHTML={{ __html: activeLesson.content }} />
          </div>

          <div className="p-8 bg-slate-50 border-t border-slate-100 flex items-center justify-between flex-wrap gap-4">
            <button 
              onClick={(e) => toggleFavorite(activeLesson.id, e)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                userProgress.favoriteLessonIds.includes(activeLesson.id) 
                ? 'bg-rose-100 text-rose-600' 
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Heart className={`w-5 h-5 ${userProgress.favoriteLessonIds.includes(activeLesson.id) ? 'fill-current' : ''}`} />
              {userProgress.favoriteLessonIds.includes(activeLesson.id) ? 'Saved to Favorites' : 'Add to Favorites'}
            </button>

            <button
              onClick={() => completeLesson(activeLesson)}
              disabled={isCompleted}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold shadow-lg transition-all transform active:scale-95 ${
                isCompleted
                  ? 'bg-green-500 text-white cursor-default'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-200'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle className="w-5 h-5" /> Completed
                </>
              ) : (
                <>
                  <PlayCircle className="w-5 h-5" /> Mark as Complete
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex bg-[#f8fafc]">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 h-full w-72 bg-white border-r border-slate-200 z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
             </div>
             <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">LinguaFlow</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="px-4 space-y-2 mt-4">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" view="dashboard" active={currentView === 'dashboard'} />
          <SidebarItem icon={BookOpen} label="Courses" view="courses" active={currentView === 'courses' || currentView === 'lesson'} />
          <SidebarItem icon={Heart} label="Favorites" view="favorites" active={currentView === 'favorites'} />
        </nav>

        <div className="absolute bottom-0 w-full p-6 border-t border-slate-100 bg-slate-50/50">
           <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-3">
                 <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">U</div>
                 <div>
                   <p className="text-sm font-bold text-slate-800">User Profile</p>
                   <p className="text-xs text-slate-500">{userProgress.completedLessonIds.length} Lessons done</p>
                 </div>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                 <div 
                   className="bg-green-500 h-2 rounded-full transition-all duration-1000" 
                   style={{ width: `${stats.progressPercent}%` }}
                 />
              </div>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 h-screen overflow-y-auto relative scroll-smooth">
        {/* Mobile Header */}
        <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between lg:hidden">
           <button onClick={() => setSidebarOpen(true)} className="text-slate-600">
             <Menu className="w-6 h-6" />
           </button>
           <span className="font-bold text-slate-800">LinguaFlow</span>
           <div className="w-6" /> {/* Spacer */}
        </div>

        <div className="p-6 lg:p-10 max-w-7xl mx-auto">
          {currentView === 'dashboard' && <DashboardView />}
          {currentView === 'courses' && <CoursesView />}
          {currentView === 'favorites' && <FavoritesView />}
          {currentView === 'lesson' && <LessonDetailView />}
        </div>
      </main>

      {/* Global Components */}
      <AITutor />
    </div>
  );
}