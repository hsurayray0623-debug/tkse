import React from 'react';
import { 
  Palette, 
  Trash2, 
  Download, 
  RefreshCw, 
  Info,
  Layers,
  Database
} from 'lucide-react';

export default function Settings({ 
  theme, 
  setTheme, 
  onResetDemoData, 
  onClearAllTasks 
}) {
  
  const themes = [
    {
      id: 'cyberpunk',
      name: '科技霓虹 (Cyberpunk Dark)',
      desc: '極具視覺衝擊力的深藍背景，配合霓虹紫、亮青與桃紅的動態邊框，營造駭客主機美學。',
      colors: ['#a855f7', '#06b6d4', '#ec4899'],
      badge: '預設'
    },
    {
      id: 'slate',
      name: '極簡商務 (Sleek Slate)',
      desc: '專業沈穩的石板灰暗面，搭配天空藍與琥珀金點綴，高階商務行政的冷靜美學。',
      colors: ['#38bdf8', '#f59e0b', '#64748b'],
      badge: '經典'
    },
    {
      id: 'matrix',
      name: '代碼矩陣 (Emerald Matrix)',
      desc: '向綠色代碼流致敬，極客最愛。全黑玻璃配上發光的翠綠代碼線條與呼吸字體。',
      colors: ['#10b981', '#34d399', '#065f46'],
      badge: '極客'
    }
  ];

  // 匯出 JSON 備份
  const handleExportData = () => {
    const tasksData = localStorage.getItem('aethertasks');
    if (!tasksData) {
      alert('無任何任務數據可匯出！');
      return;
    }
    const blob = new Blob([tasksData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AetherTask_Backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      
      {/* 主題選擇區 */}
      <div className="glass-panel" style={{
        padding: '24px',
        borderRadius: '16px',
        background: 'rgba(255,255,255,0.01)',
        border: '1px solid rgba(var(--border-rgb), 0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <Palette size={20} color="var(--primary-color)" />
          <h3 className="font-orbitron" style={{ fontSize: '1.05rem', fontWeight: 700 }}>THEME // SELECTOR</h3>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          調整乙太任務控制中心的介面光譜與視覺變數，每次切換都將同步重塑毛玻璃發光層與霓虹指示器。
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {themes.map(t => {
            const isSelected = theme === t.id;
            return (
              <div 
                key={t.id}
                onClick={() => setTheme(t.id)}
                className="glass-panel"
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  background: isSelected ? 'rgba(var(--border-rgb), 0.08)' : 'rgba(0,0,0,0.15)',
                  border: isSelected ? '1px solid var(--primary-color)' : '1px solid rgba(255,255,255,0.05)',
                  boxShadow: isSelected ? '0 0 12px var(--primary-glow)' : 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{t.name}</span>
                    <span style={{ 
                      fontSize: '0.65rem', 
                      background: isSelected ? 'var(--primary-color)' : 'rgba(255,255,255,0.08)',
                      color: isSelected ? '#fff' : 'var(--text-secondary)',
                      padding: '1px 6px',
                      borderRadius: '4px',
                      fontWeight: 'bold'
                    }}>
                      {t.badge}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{t.desc}</p>
                </div>

                {/* 顏色調色盤預覽 */}
                <div style={{ display: 'flex', gap: '6px' }}>
                  {t.colors.map((c, idx) => (
                    <div 
                      key={idx} 
                      style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        backgroundColor: c,
                        boxShadow: `0 0 6px ${c}66`
                      }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 系統資料控制台 */}
      <div className="glass-panel" style={{
        padding: '24px',
        borderRadius: '16px',
        background: 'rgba(255,255,255,0.01)',
        border: '1px solid rgba(var(--border-rgb), 0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <Database size={20} color="var(--primary-color)" />
          <h3 className="font-orbitron" style={{ fontSize: '1.05rem', fontWeight: 700 }}>DATABASE // PANEL</h3>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          備份並維護您的核心任務終端機數據。所有的異動都將即時寫入本地端加密儲存，可匯出進行物理傳輸。
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '12px'
        }}>
          {/* 匯出備份 */}
          <button 
            onClick={handleExportData}
            className="tech-button"
            style={{ justifyContent: 'center' }}
          >
            <Download size={16} />
            匯出備份 (.json)
          </button>

          {/* 重設模擬資料 */}
          <button 
            onClick={onResetDemoData}
            className="tech-button"
            style={{ justifyContent: 'center', borderColor: 'rgba(var(--border-rgb), 0.3)' }}
          >
            <RefreshCw size={16} />
            還原預設任務
          </button>

          {/* 清空所有任務 */}
          <button 
            onClick={onClearAllTasks}
            className="tech-button"
            style={{ 
              justifyContent: 'center', 
              borderColor: 'rgba(var(--danger-color), 0.3)',
              color: 'var(--danger-color)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 10px var(--danger-glow)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
          >
            <Trash2 size={16} />
            清空核心數據庫
          </button>
        </div>
      </div>

      {/* 關於本系統資訊 */}
      <div className="glass-panel pulse-glowing" style={{
        padding: '16px 20px',
        borderRadius: '12px',
        background: 'rgba(var(--border-rgb), 0.02)',
        border: '1px solid rgba(var(--border-rgb), 0.1)',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px'
      }}>
        <Info size={16} color="var(--primary-color)" style={{ marginTop: '2px', flexShrink: 0 }} />
        <div>
          <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>終端說明資訊</h4>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginTop: '4px' }}>
            乙太任務控制中心 (AetherTask) 採用最高規 HTML5 毛玻璃渲染技術設計。系統將自動快照，無需擔心意外關閉頁面。
            部署規格完全符合 Vercel Edge Service 架構，具備零時差冷啟動特點。
          </p>
        </div>
      </div>

    </div>
  );
}
