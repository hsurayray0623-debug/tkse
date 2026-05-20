import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Plus, 
  Menu, 
  Clock, 
  Cpu, 
  Palette 
} from 'lucide-react';

export default function Navbar({ 
  searchQuery, 
  setSearchQuery, 
  onAddTaskClick, 
  sidebarOpen, 
  setSidebarOpen,
  theme,
  setTheme
}) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 格式化時間
  const formatTime = (date) => {
    return date.toLocaleTimeString('zh-TW', { hour12: false });
  };

  // 格式化日期
  const formatDate = (date) => {
    const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    const w = weekDays[date.getDay()];
    return `${y}/${m}/${d} (${w})`;
  };

  // 根據時間產生科技感問候語
  const getGreeting = () => {
    const hr = currentTime.getHours();
    if (hr < 5) return '夜深了，指揮官。注意維持核心機能';
    if (hr < 9) return '清晨好，指揮官。大腦神經元已就緒';
    if (hr < 12) return '早安，指揮官。今日排程已載入';
    if (hr < 14) return '午安，指揮官。能源核心已補充';
    if (hr < 18) return '下午好，指揮官。任務進度穩定運作中';
    if (hr < 22) return '晚安，指揮官。逐步關閉高能耗任務';
    return '深夜好，指揮官。系統進入低能耗同步模式';
  };

  const themes = [
    { id: 'cyberpunk', name: '科技霓虹' },
    { id: 'slate', name: '極簡商務' },
    { id: 'matrix', name: '代碼矩陣' }
  ];

  return (
    <header className="glass-panel navbar-area" style={{
      height: 'var(--navbar-height)',
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: 'rgba(var(--bg-rgb), 0.5)',
      borderBottom: '1px solid rgba(var(--border-rgb), 0.15)',
      position: 'relative'
    }}>
      {/* 行動裝置漢堡選單與標題 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            display: window.innerWidth <= 1024 ? 'flex' : 'none',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4px',
            borderRadius: '6px',
            border: '1px solid rgba(var(--border-rgb), 0.2)'
          }}
        >
          <Menu size={20} />
        </button>

        {/* 系統問候語與狀態 */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            {getGreeting()}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: 'var(--success-color)',
              boxShadow: '0 0 6px var(--success-glow)'
            }}></span>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', letterSpacing: '0.5px' }}>
              系統狀態：正常 | 網路延遲: 12ms | VERCEL: READY
            </span>
          </div>
        </div>
      </div>

      {/* 右側工具列 (時間、搜尋、新增、主題) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* 電子時鐘儀表 */}
        <div className="glass-panel" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '6px 14px',
          borderRadius: '8px',
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(var(--border-rgb), 0.08)',
          fontSize: '0.8rem',
          color: 'var(--text-secondary)'
        }}>
          <Clock size={14} color="var(--primary-color)" />
          <div>
            <span className="font-orbitron" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {formatTime(currentTime)}
            </span>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginLeft: '8px', display: window.innerWidth <= 768 ? 'none' : 'inline' }}>
              {formatDate(currentTime)}
            </span>
          </div>
        </div>

        {/* 科技搜尋框 */}
        <div style={{ position: 'relative', display: window.innerWidth <= 576 ? 'none' : 'block' }}>
          <Search size={16} style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-secondary)'
          }} />
          <input
            type="text"
            placeholder="掃描任務庫..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="tech-input"
            style={{
              paddingLeft: '36px',
              width: '200px',
              fontSize: '0.85rem'
            }}
          />
        </div>

        {/* 主題快速切換 */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <select 
            value={theme} 
            onChange={(e) => setTheme(e.target.value)}
            className="tech-input"
            style={{
              padding: '6px 28px 6px 10px',
              fontSize: '0.8rem',
              backgroundImage: 'none',
              cursor: 'pointer',
              borderColor: 'rgba(var(--border-rgb), 0.2)',
              backgroundColor: 'rgba(0, 0, 0, 0.2)'
            }}
          >
            {themes.map(t => (
              <option key={t.id} value={t.id} style={{ backgroundColor: 'rgb(18, 18, 35)', color: '#fff' }}>
                {t.name}
              </option>
            ))}
          </select>
          <Palette size={14} style={{
            position: 'absolute',
            right: '10px',
            pointerEvents: 'none',
            color: 'var(--primary-color)'
          }} />
        </div>

        {/* 快速新增任務按鈕 */}
        <button 
          onClick={onAddTaskClick}
          className="tech-button tech-button-primary"
          style={{
            padding: '8px 16px',
            fontSize: '0.85rem'
          }}
        >
          <Plus size={16} />
          <span style={{ display: window.innerWidth <= 640 ? 'none' : 'inline' }}>建立任務</span>
        </button>
      </div>
    </header>
  );
}
