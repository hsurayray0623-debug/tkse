import React from 'react';
import { 
  LayoutDashboard, 
  ListTodo, 
  AlertOctagon, 
  Tag, 
  Terminal,
  ChevronRight,
  Shield,
  Settings as SettingsIcon
} from 'lucide-react';

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  activeCategory, 
  setActiveCategory,
  categories, 
  tasks,
  sidebarOpen,
  setSidebarOpen 
}) {
  // 計算各種統計數據
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  // 計算特定分類的任務數
  const getCategoryCount = (cat) => {
    return tasks.filter(t => t.category === cat).length;
  };

  // 計算高優先級的任務數
  const highPriorityCount = tasks.filter(t => t.priority === 'high' && t.status !== 'completed').length;

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setActiveCategory(null); // 切換主分頁時清除分類過濾
    if (window.innerWidth <= 1024) {
      setSidebarOpen(false); // 手機板點擊後關閉側欄
    }
  };

  const handleCategoryClick = (cat) => {
    setActiveTab('category');
    setActiveCategory(cat);
    if (window.innerWidth <= 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <aside className={`glass-panel sidebar-area h-full flex flex-col justify-between p-6 overflow-y-auto border-r ${sidebarOpen ? 'open' : ''}`}
      style={{
        width: 'var(--sidebar-width)',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        backgroundColor: 'rgba(var(--bg-rgb), 0.75)',
        borderRight: '1px solid rgba(var(--border-rgb), 0.15)',
        position: window.innerWidth <= 1024 ? 'fixed' : 'relative',
        left: window.innerWidth <= 1024 && !sidebarOpen ? '-100%' : '0',
        transition: 'left var(--transition-speed) cubic-bezier(0.4, 0, 0.2, 1)',
        zIndex: 50
      }}
    >
      {/* 頂部標誌 */}
      <div>
        <div className="flex items-center gap-3 mb-8" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
          <div className="pulse-glowing" style={{ 
            width: '36px', 
            height: '36px', 
            borderRadius: '10px', 
            background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 12px var(--primary-glow)'
          }}>
            <Terminal size={18} color="#fff" />
          </div>
          <div>
            <h1 className="font-orbitron neon-text-glow" style={{ 
              fontSize: '1.25rem', 
              fontWeight: 800, 
              letterSpacing: '1px', 
              color: 'var(--text-primary)',
              background: 'linear-gradient(90deg, #fff, var(--primary-color))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              AETHER // TASK
            </h1>
            <span style={{ fontSize: '0.65rem', letterSpacing: '2px', color: 'var(--secondary-color)', fontWeight: 600, display: 'block', marginTop: '2px' }}>
              乙太任務控制系統
            </span>
          </div>
        </div>

        {/* 使用者資訊區 */}
        <div className="glass-panel" style={{
          padding: '12px',
          borderRadius: '12px',
          marginBottom: '28px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(var(--border-rgb), 0.1)'
        }}>
          <div style={{ position: 'relative' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              color: '#fff',
              fontSize: '1.1rem',
              boxShadow: '0 0 8px var(--primary-glow)'
            }}>
              RH
            </div>
            <div style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: 'var(--success-color)',
              position: 'absolute',
              bottom: '0',
              right: '0',
              border: '2px solid rgb(var(--bg-rgb))',
              boxShadow: '0 0 6px var(--success-glow)'
            }}></div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>指揮官 Ray</span>
              <Shield size={12} color="var(--accent-color)" />
            </div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>等級: Alpha 管理員</span>
          </div>
        </div>

        {/* 導覽選單 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '6px', paddingLeft: '8px' }}>
            核心終端
          </span>
          
          <button 
            onClick={() => handleTabClick('dashboard')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 12px',
              borderRadius: '8px',
              background: activeTab === 'dashboard' ? 'rgba(var(--border-rgb), 0.15)' : 'transparent',
              border: 'none',
              borderLeft: activeTab === 'dashboard' ? '3px solid var(--primary-color)' : '3px solid transparent',
              color: activeTab === 'dashboard' ? 'var(--primary-color)' : 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              textAlign: 'left'
            }}
            className="sidebar-btn"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <LayoutDashboard size={18} />
              <span style={{ fontSize: '0.9rem', fontWeight: activeTab === 'dashboard' ? 600 : 500 }}>控制中心</span>
            </div>
            <ChevronRight size={14} style={{ opacity: activeTab === 'dashboard' ? 1 : 0, transition: 'opacity 0.2s' }} />
          </button>

          <button 
            onClick={() => handleTabClick('tasks')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 12px',
              borderRadius: '8px',
              background: activeTab === 'tasks' ? 'rgba(var(--border-rgb), 0.15)' : 'transparent',
              border: 'none',
              borderLeft: activeTab === 'tasks' ? '3px solid var(--primary-color)' : '3px solid transparent',
              color: activeTab === 'tasks' ? 'var(--primary-color)' : 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              textAlign: 'left'
            }}
            className="sidebar-btn"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ListTodo size={18} />
              <span style={{ fontSize: '0.9rem', fontWeight: activeTab === 'tasks' ? 600 : 500 }}>任務清單</span>
            </div>
            <span style={{ 
              fontSize: '0.75rem', 
              background: activeTab === 'tasks' ? 'var(--primary-color)' : 'rgba(255,255,255,0.08)', 
              color: activeTab === 'tasks' ? '#fff' : 'var(--text-secondary)',
              padding: '2px 8px', 
              borderRadius: '20px',
              fontWeight: 600
            }}>
              {totalTasks}
            </span>
          </button>

          <button 
            onClick={() => handleTabClick('highPriority')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 12px',
              borderRadius: '8px',
              background: activeTab === 'highPriority' ? 'rgba(var(--border-rgb), 0.15)' : 'transparent',
              border: 'none',
              borderLeft: activeTab === 'highPriority' ? '3px solid var(--primary-color)' : '3px solid transparent',
              color: activeTab === 'highPriority' ? 'var(--accent-color)' : 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              textAlign: 'left'
            }}
            className="sidebar-btn"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <AlertOctagon size={18} />
              <span style={{ fontSize: '0.9rem', fontWeight: activeTab === 'highPriority' ? 600 : 500 }}>高優先任務</span>
            </div>
            {highPriorityCount > 0 && (
              <span style={{ 
                fontSize: '0.75rem', 
                background: 'var(--accent-color)', 
                color: '#fff', 
                padding: '2px 8px', 
                borderRadius: '20px',
                fontWeight: 600,
                boxShadow: '0 0 8px var(--accent-glow)'
              }}>
                {highPriorityCount}
              </span>
            )}
          </button>

          <button 
            onClick={() => handleTabClick('settings')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 12px',
              borderRadius: '8px',
              background: activeTab === 'settings' ? 'rgba(var(--border-rgb), 0.15)' : 'transparent',
              border: 'none',
              borderLeft: activeTab === 'settings' ? '3px solid var(--primary-color)' : '3px solid transparent',
              color: activeTab === 'settings' ? 'var(--primary-color)' : 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              textAlign: 'left'
            }}
            className="sidebar-btn"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <SettingsIcon size={18} />
              <span style={{ fontSize: '0.9rem', fontWeight: activeTab === 'settings' ? 600 : 500 }}>系統設定</span>
            </div>
            <ChevronRight size={14} style={{ opacity: activeTab === 'settings' ? 1 : 0, transition: 'opacity 0.2s' }} />
          </button>
        </div>

        {/* 分類清單 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '24px' }}>
          <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '6px', paddingLeft: '8px' }}>
            任務分類
          </span>
          {categories.map(cat => {
            const isSelected = activeTab === 'category' && activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  background: isSelected ? 'rgba(var(--border-rgb), 0.15)' : 'transparent',
                  border: 'none',
                  borderLeft: isSelected ? `3px solid ${cat.color}` : '3px solid transparent',
                  color: isSelected ? cat.color : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
                className="sidebar-btn"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Tag size={16} style={{ color: cat.color }} />
                  <span style={{ fontSize: '0.85rem', fontWeight: isSelected ? 600 : 500 }}>{cat.name}</span>
                </div>
                <span style={{ 
                  fontSize: '0.7rem', 
                  color: isSelected ? '#fff' : 'var(--text-muted)',
                  background: isSelected ? cat.color : 'transparent',
                  padding: '1px 6px',
                  borderRadius: '10px'
                }}>
                  {getCategoryCount(cat.id)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 底部今日進度面板 */}
      <div className="glass-panel pulse-glowing" style={{
        padding: '16px',
        borderRadius: '16px',
        background: 'rgba(var(--border-rgb), 0.03)',
        border: '1px solid rgba(var(--border-rgb), 0.15)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
        marginTop: 'auto'
      }}>
        <div style={{ position: 'relative', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyItems: 'center' }}>
          <svg style={{ transform: 'rotate(-90deg)', width: '80px', height: '80px' }}>
            <circle
              cx="40"
              cy="40"
              r="34"
              style={{
                stroke: 'rgba(255, 255, 255, 0.05)',
                strokeWidth: '6',
                fill: 'none'
              }}
            />
            <circle
              cx="40"
              cy="40"
              r="34"
              style={{
                stroke: 'var(--primary-color)',
                strokeWidth: '6',
                fill: 'none',
                strokeDasharray: '213.6',
                strokeDashoffset: 213.6 - (213.6 * completionPercentage) / 100,
                strokeLinecap: 'round',
                transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                filter: 'drop-shadow(0 0 6px var(--primary-glow))'
              }}
            />
          </svg>
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <span className="font-orbitron" style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
              {completionPercentage}%
            </span>
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <h4 style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: 600 }}>今日防禦進度</h4>
          <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
            已完成 {completedTasks} / 總計 {totalTasks}
          </p>
        </div>
      </div>
    </aside>
  );
}
