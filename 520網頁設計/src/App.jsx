import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import StatsSection from './components/StatsSection';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';
import Settings from './components/Settings';

// 預設分類標籤定義
const CATEGORIES = [
  { id: 'work', name: '工作任務 (Work)', color: '#38bdf8' },
  { id: 'personal', name: '個人核心 (Personal)', color: '#a855f7' },
  { id: 'study', name: '研究學習 (Study)', color: '#34d399' },
  { id: 'project', name: '專案開發 (Project)', color: '#f43f5e' },
  { id: 'life', name: '生命維持 (Life)', color: '#fbbf24' }
];

// 預設太空防衛科幻待辦任務
const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: '量子防禦層主機模組升級與校正',
    desc: '需整合全體發電機的量子糾纏線程，維持能量偏振率在 99.98% 以上，防止任何外來電磁脈衝突防。',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // 明天
    priority: 'high',
    status: 'in_progress',
    category: 'project',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: 'task-2',
    title: '備份超空間跳躍航道坐標數據矩陣',
    desc: '確保將第 5 象限的跳躍矢量坐標完整寫入物理隔離的「黑盒」資料庫，以應對恆星風暴造成的記憶體毀損。',
    date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // 三天後
    priority: 'medium',
    status: 'pending',
    category: 'work',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
  },
  {
    id: 'task-3',
    title: '同步大腦皮質神經元與乙太雲端節點',
    desc: '完成例行性記憶皮層快照上傳，本次同步率達 100%，突觸暫存區已順利釋放。',
    date: new Date().toISOString().split('T')[0], // 今天
    priority: 'low',
    status: 'completed',
    category: 'personal',
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
  },
  {
    id: 'task-4',
    title: '修復重力感應核心故障程式碼',
    desc: '⚠️ 嚴重錯誤：重力感應核心在曲速引擎啟動時出現 0.05G 的向下偏差。急需修復物理校正矩陣中的量子算子錯誤。',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0], // 昨天 (過期!)
    priority: 'high',
    status: 'pending',
    category: 'work',
    createdAt: new Date(Date.now() - 3600000 * 72).toISOString()
  },
  {
    id: 'task-5',
    title: '盤點防衛艦生命維持系統氧氣與物資',
    desc: '進行月度例行物資盤點。維持飲用水與合成蛋白存量在 180 天安全線以上，並更新氧氣循環閥耗損報告。',
    date: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0], // 五天後
    priority: 'low',
    status: 'pending',
    category: 'life',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
  }
];

export default function App() {
  // 1. 初始化狀態
  const [tasks, setTasks] = useState(() => {
    const localData = localStorage.getItem('aethertasks');
    return localData ? JSON.parse(localData) : INITIAL_TASKS;
  });

  const [theme, setTheme] = useState(() => {
    const localTheme = localStorage.getItem('aethertheme');
    return localTheme || 'cyberpunk';
  });

  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'tasks', 'highPriority', 'category', 'settings'
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // 2. 主題同步機制
  useEffect(() => {
    // 移除現有主題類別並添加新類別
    document.documentElement.className = '';
    document.documentElement.classList.add(`theme-${theme}`);
    localStorage.setItem('aethertheme', theme);
  }, [theme]);

  // 3. 任務數據同步機制
  useEffect(() => {
    localStorage.setItem('aethertasks', JSON.stringify(tasks));
  }, [tasks]);

  // 4. 勾選/取消完成狀態切換
  const handleToggleStatus = (id) => {
    setTasks(prevTasks => prevTasks.map(task => {
      if (task.id === id) {
        const nextStatus = task.status === 'completed' ? 'pending' : 'completed';
        return { ...task, status: nextStatus };
      }
      return task;
    }));
  };

  // 5. 刪除任務
  const handleDeleteTask = (id) => {
    if (window.confirm('確定要永久刪除此項核心任務節點嗎？此動作將無法復原。')) {
      setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    }
  };

  // 6. 新增或修改任務儲存
  const handleSaveTask = (taskData) => {
    if (taskData.id) {
      // 編輯模式
      setTasks(prevTasks => prevTasks.map(task => 
        task.id === taskData.id ? { ...task, ...taskData } : task
      ));
    } else {
      // 新增模式
      const newTask = {
        ...taskData,
        id: `task-${Date.now()}`,
        createdAt: new Date().toISOString()
      };
      setTasks(prevTasks => [newTask, ...prevTasks]);
    }
  };

  // 7. 系統功能：還原預設資料
  const handleResetDemoData = () => {
    if (window.confirm('此動作將會覆寫目前的待辦事項，並載入初始的星際防禦模擬任務。是否確認還原？')) {
      setTasks(INITIAL_TASKS);
      setActiveTab('dashboard');
    }
  };

  // 8. 系統功能：清空所有資料
  const handleClearAllTasks = () => {
    if (window.confirm('⚠️ 警告：您正準備清除整個待辦清單資料庫！所有資料將會消失。是否確認執行？')) {
      setTasks([]);
      setActiveTab('dashboard');
    }
  };

  const handleAddTaskClick = () => {
    setTaskToEdit(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  // 取得目前分頁的標題字樣
  const getPageHeader = () => {
    if (activeTab === 'dashboard') return { main: '控制中心大盤 (DASHBOARD)', sub: '即時遙測生產力指標與核心作戰進程' };
    if (activeTab === 'tasks') return { main: '任務矩陣資料庫 (GLOBAL OPERATION MATRIX)', sub: '掃描並同步全體排程項目' };
    if (activeTab === 'highPriority') return { main: '高度危急威脅級別 (CRITICAL ACTIONS)', sub: '優先處置最高優先級的待辦事件' };
    if (activeTab === 'settings') return { main: '終端核心設定系統 (SYSTEM CONFIGURATION)', sub: '調整主題介面與維護物理儲存數據' };
    if (activeTab === 'category' && activeCategory) {
      const cat = CATEGORIES.find(c => c.id === activeCategory);
      return { 
        main: `${cat?.name.toUpperCase()} (CATEGORY MATRIX)`, 
        sub: `篩選目前歸類於「${cat?.name}」的排程節點` 
      };
    }
    return { main: '控制台 (CONSOLE)', sub: '乙太網路正常運作中' };
  };

  const pageHeader = getPageHeader();

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'grid' }}>
      
      {/* 1. 左側側邊欄 */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        activeCategory={activeCategory} 
        setActiveCategory={setActiveCategory}
        categories={CATEGORIES}
        tasks={tasks}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* 手機板側欄點擊外部遮罩 */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(4px)',
            zIndex: 45,
            display: window.innerWidth <= 1024 ? 'block' : 'none'
          }}
        />
      )}

      {/* 2. 上方導覽列 */}
      <Navbar 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onAddTaskClick={handleAddTaskClick}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        theme={theme}
        setTheme={setTheme}
      />

      {/* 3. 主內容區 */}
      <main className="main-area">
        
        {/* 動態區段標題 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <h2 className="font-orbitron neon-text-glow" style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '1px', color: 'var(--text-primary)' }}>
            // {pageHeader.main}
          </h2>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            {pageHeader.sub}
          </p>
        </div>

        {/* 控制中心主頁 (額外顯示數據指標卡片) */}
        {activeTab === 'dashboard' && (
          <StatsSection tasks={tasks} />
        )}

        {/* 任務清單渲染或設定介面渲染 */}
        {activeTab !== 'settings' ? (
          <TaskList 
            tasks={tasks}
            onToggleStatus={handleToggleStatus}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
            activeTab={activeTab}
            activeCategory={activeCategory}
            categories={CATEGORIES}
            searchQuery={searchQuery}
          />
        ) : (
          <Settings 
            theme={theme}
            setTheme={setTheme}
            onResetDemoData={handleResetDemoData}
            onClearAllTasks={handleClearAllTasks}
          />
        )}

      </main>

      {/* 4. 任務新增與編輯毛玻璃彈窗 */}
      <TaskModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        taskToEdit={taskToEdit}
        categories={CATEGORIES}
      />

    </div>
  );
}
