import React, { useState } from 'react';
import { 
  Calendar, 
  Trash2, 
  Edit3, 
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  Compass,
  ArrowUpDown,
  Tag
} from 'lucide-react';

export default function TaskList({ 
  tasks, 
  onToggleStatus, 
  onDeleteTask, 
  onEditTask, 
  activeTab, 
  activeCategory,
  categories,
  searchQuery
}) {
  const [sortBy, setSortBy] = useState('dueDate'); // 'dueDate', 'priority', 'createdAt'
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'pending', 'in_progress', 'completed'
  const [priorityFilter, setPriorityFilter] = useState('all'); // 'all', 'high', 'medium', 'low'
  const [expandedTasks, setExpandedTasks] = useState({});

  // 展開或收合任務描述
  const toggleExpand = (id) => {
    setExpandedTasks(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // 優先級顏色和對比文字
  const getPriorityInfo = (priority) => {
    switch (priority) {
      case 'high':
        return { color: 'var(--danger-color)', glow: 'var(--danger-glow)', label: '高度危急' };
      case 'medium':
        return { color: 'var(--warning-color)', glow: 'var(--warning-glow)', label: '中度警戒' };
      case 'low':
      default:
        return { color: 'var(--secondary-color)', glow: 'var(--secondary-glow)', label: '低度優先' };
    }
  };

  // 狀態顏色
  const getStatusLabel = (status) => {
    switch (status) {
      case 'completed': return { name: '已解鎖', color: 'var(--success-color)' };
      case 'in_progress': return { name: '執行中', color: 'var(--warning-color)' };
      case 'pending':
      default:
        return { name: '待處理', color: 'var(--text-secondary)' };
    }
  };

  // 判斷是否過期
  const isOverdue = (dateStr, status) => {
    if (!dateStr || status === 'completed') return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(dateStr);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today;
  };

  // 任務篩選邏輯
  const filteredTasks = tasks.filter(task => {
    // 1. 側邊欄 Tab / 分類過濾
    if (activeTab === 'highPriority' && task.priority !== 'high') return false;
    if (activeTab === 'category' && task.category !== activeCategory) return false;
    
    // 2. 搜尋過濾 (搜尋標題、描述、分類名稱)
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchTitle = task.title.toLowerCase().includes(query);
      const matchDesc = task.desc?.toLowerCase().includes(query) || false;
      const categoryName = categories.find(c => c.id === task.category)?.name.toLowerCase() || '';
      const matchCat = categoryName.includes(query);
      if (!matchTitle && !matchDesc && !matchCat) return false;
    }

    // 3. 狀態過濾 (TaskList 頂部篩選)
    if (statusFilter !== 'all') {
      if (statusFilter === 'pending' && task.status !== 'pending') return false;
      if (statusFilter === 'in_progress' && task.status !== 'in_progress') return false;
      if (statusFilter === 'completed' && task.status !== 'completed') return false;
    }

    // 4. 優先級過濾
    if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;

    return true;
  });

  // 任務排序邏輯
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'dueDate') {
      if (!a.date) return 1;
      if (!b.date) return -1;
      return new Date(a.date) - new Date(b.date);
    }
    if (sortBy === 'priority') {
      const priorityWeight = { high: 3, medium: 2, low: 1 };
      return priorityWeight[b.priority] - priorityWeight[a.priority];
    }
    if (sortBy === 'createdAt') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    return 0;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
      
      {/* 篩選與排序控制列 */}
      <div className="glass-panel" style={{
        padding: '16px 20px',
        borderRadius: '16px',
        background: 'rgba(255,255,255,0.01)',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
        border: '1px solid rgba(var(--border-rgb), 0.1)'
      }}>
        {/* 狀態頁籤 */}
        <div style={{ display: 'flex', gap: '4px', background: 'rgba(0,0,0,0.2)', padding: '4px', borderRadius: '8px' }}>
          {[
            { id: 'all', name: '全部' },
            { id: 'pending', name: '待處理' },
            { id: 'in_progress', name: '執行中' },
            { id: 'completed', name: '已完成' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              style={{
                border: 'none',
                background: statusFilter === tab.id ? 'var(--primary-color)' : 'transparent',
                color: statusFilter === tab.id ? '#fff' : 'var(--text-secondary)',
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: statusFilter === tab.id ? '0 2px 8px var(--primary-glow)' : 'none'
              }}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* 排序與篩選下拉選單 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          
          {/* 優先級篩選 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <SlidersHorizontal size={14} color="var(--text-secondary)" />
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="tech-input"
              style={{ padding: '6px 24px 6px 8px', fontSize: '0.8rem', backgroundColor: 'rgba(0,0,0,0.15)' }}
            >
              <option value="all">所有優先級</option>
              <option value="high">高度危急</option>
              <option value="medium">中度警戒</option>
              <option value="low">低度優先</option>
            </select>
          </div>

          {/* 排序欄位 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ArrowUpDown size={14} color="var(--text-secondary)" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="tech-input"
              style={{ padding: '6px 24px 6px 8px', fontSize: '0.8rem', backgroundColor: 'rgba(0,0,0,0.15)' }}
            >
              <option value="dueDate">截止日期 順序</option>
              <option value="priority">優先等級 降序</option>
              <option value="createdAt">建立時間 最新</option>
            </select>
          </div>
        </div>
      </div>

      {/* 任務清單主體 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {sortedTasks.length > 0 ? (
          sortedTasks.map(task => {
            const pInfo = getPriorityInfo(task.priority);
            const isTaskOverdue = isOverdue(task.date, task.status);
            const isCompleted = task.status === 'completed';
            const catInfo = categories.find(c => c.id === task.category);
            const isExpanded = !!expandedTasks[task.id];

            return (
              <div 
                key={task.id} 
                className="glass-panel" 
                style={{
                  borderRadius: '12px',
                  background: isCompleted ? 'rgba(255,255,255,0.01)' : 'rgba(var(--bg-rgb), 0.45)',
                  borderLeft: `4px solid ${isCompleted ? 'var(--success-color)' : pInfo.color}`,
                  padding: '16px 20px',
                  boxShadow: isCompleted 
                    ? 'none' 
                    : `0 4px 12px rgba(0,0,0,0.12), 0 0 10px ${pInfo.glow}11`,
                  opacity: isCompleted ? 0.7 : 1,
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* 任務主要排版：勾選、文字、標籤、按鈕 */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px' }}>
                  
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', flex: 1 }}>
                    {/* 客製化核取方塊 */}
                    <div 
                      onClick={() => onToggleStatus(task.id)}
                      className={`custom-checkbox ${isCompleted ? 'checked' : ''}`}
                      style={{ marginTop: '2px', flexShrink: 0 }}
                    >
                      <span className="check-icon" style={{ fontSize: '0.8rem', color: '#fff', fontWeight: 'bold' }}>✓</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '100%' }}>
                      {/* 標題與分類標籤 */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <h3 style={{ 
                          fontSize: '0.95rem', 
                          fontWeight: 600, 
                          color: isCompleted ? 'var(--text-muted)' : 'var(--text-primary)',
                          textDecoration: isCompleted ? 'line-through' : 'none',
                          wordBreak: 'break-all',
                          cursor: 'pointer'
                        }}
                          onClick={() => toggleExpand(task.id)}
                        >
                          {task.title}
                        </h3>

                        {/* 分類標籤 */}
                        {catInfo && (
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '0.65rem',
                            fontWeight: 600,
                            color: catInfo.color,
                            backgroundColor: `${catInfo.color}15`,
                            border: `1px solid ${catInfo.color}33`,
                            padding: '1px 8px',
                            borderRadius: '12px'
                          }}>
                            <Tag size={8} />
                            {catInfo.name}
                          </span>
                        )}

                        {/* 優先級標籤 */}
                        {!isCompleted && (
                          <span style={{
                            fontSize: '0.65rem',
                            fontWeight: 600,
                            color: pInfo.color,
                            backgroundColor: `${pInfo.color}15`,
                            border: `1px solid ${pInfo.color}33`,
                            padding: '1px 8px',
                            borderRadius: '12px'
                          }}>
                            {pInfo.label}
                          </span>
                        )}
                        
                        {/* 狀態標籤 */}
                        <span style={{
                          fontSize: '0.65rem',
                          fontWeight: 600,
                          color: getStatusLabel(task.status).color,
                          backgroundColor: `${getStatusLabel(task.status).color}10`,
                          padding: '1px 6px',
                          borderRadius: '4px',
                          border: `1px solid ${getStatusLabel(task.status).color}20`
                        }}>
                          {getStatusLabel(task.status).name}
                        </span>
                      </div>

                      {/* 截止日期與過期提示 */}
                      {task.date && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                          <Calendar size={12} color={isTaskOverdue ? 'var(--danger-color)' : 'var(--text-secondary)'} />
                          <span style={{ 
                            fontSize: '0.75rem', 
                            color: isTaskOverdue ? 'var(--danger-color)' : 'var(--text-secondary)',
                            fontWeight: isTaskOverdue ? 700 : 400
                          }}
                            className={isTaskOverdue ? 'pulse-glowing' : ''}
                          >
                            截止：{task.date}
                          </span>
                          {isTaskOverdue && (
                            <span style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '2px',
                              fontSize: '0.65rem',
                              color: '#fff',
                              background: 'var(--danger-color)',
                              padding: '1px 6px',
                              borderRadius: '4px',
                              boxShadow: '0 0 6px var(--danger-glow)',
                              fontWeight: 'bold',
                              animation: 'pulse-glow 1.5s infinite'
                            }}>
                              <AlertTriangle size={10} />
                              過期
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 右側操作按鈕 */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                    {/* 展開詳細內容按鈕 */}
                    {task.desc && (
                      <button 
                        onClick={() => toggleExpand(task.id)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--text-secondary)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          padding: '4px',
                          borderRadius: '6px'
                        }}
                      >
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                    )}

                    {/* 編輯 */}
                    <button 
                      onClick={() => onEditTask(task)}
                      style={{
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(var(--border-rgb), 0.1)',
                        color: 'var(--primary-color)',
                        cursor: 'pointer',
                        padding: '6px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s'
                      }}
                      className="action-btn"
                    >
                      <Edit3 size={14} />
                    </button>

                    {/* 刪除 */}
                    <button 
                      onClick={() => onDeleteTask(task.id)}
                      style={{
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(var(--danger-color), 0.15)',
                        color: 'var(--danger-color)',
                        cursor: 'pointer',
                        padding: '6px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s'
                      }}
                      className="action-btn-danger"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                </div>

                {/* 展開的任務描述 */}
                {isExpanded && task.desc && (
                  <div style={{
                    marginTop: '12px',
                    paddingTop: '12px',
                    borderTop: '1px dashed rgba(255,255,255,0.08)',
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.5',
                    wordBreak: 'break-all',
                    whiteSpace: 'pre-wrap'
                  }}>
                    {task.desc}
                  </div>
                )}

              </div>
            );
          })
        ) : (
          /* 太空科技寂靜空狀態 */
          <div className="glass-panel" style={{
            padding: '48px 24px',
            borderRadius: '16px',
            background: 'rgba(255,255,255,0.01)',
            textAlign: 'center',
            border: '1px dashed rgba(var(--border-rgb), 0.15)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px'
          }}>
            <div className="pulse-glowing" style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'rgba(var(--border-rgb), 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-muted)'
            }}>
              <Compass size={28} className="spin-effect" style={{ transform: 'rotate(45deg)', opacity: 0.6 }} />
            </div>
            <div>
              <h4 className="font-orbitron neon-text-glow" style={{ fontSize: '1rem', color: 'var(--primary-color)', fontWeight: 600 }}>
                太空雷達：無活躍目標
              </h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                當前篩選條件下查無任何威脅節點，請建立新的防禦工作或調整篩選器。
              </p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
