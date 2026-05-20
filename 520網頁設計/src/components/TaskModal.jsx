import React, { useState, useEffect } from 'react';
import { X, Calendar, AlertOctagon, Tag, FileText } from 'lucide-react';

export default function TaskModal({ 
  isOpen, 
  onClose, 
  onSave, 
  taskToEdit, 
  categories 
}) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [date, setDate] = useState('');
  const [priority, setPriority] = useState('medium');
  const [status, setStatus] = useState('pending');
  const [category, setCategory] = useState(categories[0]?.id || 'work');
  const [error, setError] = useState('');

  // 當編輯對象改變或模窗打開時，重設表單資料
  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title || '');
      setDesc(taskToEdit.desc || '');
      setDate(taskToEdit.date || '');
      setPriority(taskToEdit.priority || 'medium');
      setStatus(taskToEdit.status || 'pending');
      setCategory(taskToEdit.category || categories[0]?.id || 'work');
    } else {
      setTitle('');
      setDesc('');
      // 預設截止日期為明天
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];
      setDate(tomorrowStr);
      setPriority('medium');
      setStatus('pending');
      setCategory(categories[0]?.id || 'work');
    }
    setError('');
  }, [taskToEdit, isOpen, categories]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('任務名稱為必填項目');
      return;
    }

    const taskData = {
      title: title.trim(),
      desc: desc.trim(),
      date,
      priority,
      status,
      category,
      id: taskToEdit ? taskToEdit.id : undefined,
      createdAt: taskToEdit ? taskToEdit.createdAt : undefined
    };

    onSave(taskData);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '16px'
    }}
      onClick={onClose}
    >
      <div 
        className="glass-panel pulse-glowing"
        style={{
          width: '100%',
          maxWidth: '520px',
          borderRadius: '16px',
          background: 'rgba(18, 18, 30, 0.85)',
          border: '1px solid rgba(var(--border-rgb), 0.25)',
          boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
          overflow: 'hidden',
          animation: 'check-pop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 彈窗標頭 */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 24px',
          borderBottom: '1px solid rgba(var(--border-rgb), 0.15)',
          background: 'rgba(255,255,255,0.02)'
        }}>
          <h3 className="font-orbitron neon-text-glow" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary-color)' }}>
            {taskToEdit ? 'EDIT // TASK' : 'CREATE // TASK'}
          </h3>
          <button 
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '4px',
              borderRadius: '50%',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <X size={18} />
          </button>
        </div>

        {/* 彈窗表單 */}
        <form onSubmit={handleSubmit} style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* 錯誤提示 */}
          {error && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid var(--danger-color)',
              color: 'var(--danger-color)',
              padding: '10px 14px',
              borderRadius: '8px',
              fontSize: '0.8rem',
              fontWeight: 600
            }}>
              ⚠️ {error}
            </div>
          )}

          {/* 任務名稱 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.5px' }}>
              任務代碼/名稱
            </label>
            <input
              type="text"
              placeholder="請輸入核心任務..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="tech-input"
              autoFocus
            />
          </div>

          {/* 任務描述 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.5px' }}>
              任務詳細描述 (可空)
            </label>
            <textarea
              placeholder="請輸入更詳細的目標指引..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="tech-input"
              style={{
                minHeight: '80px',
                resize: 'vertical',
                lineHeight: '1.4'
              }}
            />
          </div>

          {/* 分類與截止日期 (兩欄) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {/* 分類選擇 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Tag size={12} />
                分類標籤
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="tech-input"
                style={{ cursor: 'pointer', paddingRight: '28px' }}
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id} style={{ backgroundColor: '#181c24', color: '#fff' }}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* 截止日期 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Calendar size={12} />
                截止日期
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="tech-input"
                style={{ cursor: 'pointer' }}
              />
            </div>
          </div>

          {/* 優先級與狀態選擇 (兩欄) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {/* 優先級 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <AlertOctagon size={12} />
                危急程度
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="tech-input"
                style={{ cursor: 'pointer' }}
              >
                <option value="high" style={{ backgroundColor: '#181c24', color: 'var(--danger-color)' }}>高度危急 (High)</option>
                <option value="medium" style={{ backgroundColor: '#181c24', color: 'var(--warning-color)' }}>中度警戒 (Medium)</option>
                <option value="low" style={{ backgroundColor: '#181c24', color: 'var(--secondary-color)' }}>低度優先 (Low)</option>
              </select>
            </div>

            {/* 狀態 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <FileText size={12} />
                執行狀態
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="tech-input"
                style={{ cursor: 'pointer' }}
              >
                <option value="pending" style={{ backgroundColor: '#181c24' }}>待處理 (Pending)</option>
                <option value="in_progress" style={{ backgroundColor: '#181c24' }}>執行中 (In Progress)</option>
                <option value="completed" style={{ backgroundColor: '#181c24' }}>已完成 (Completed)</option>
              </select>
            </div>
          </div>

          {/* 表單按鈕 */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'flex-end', 
            gap: '12px', 
            marginTop: '12px',
            paddingTop: '16px',
            borderTop: '1px solid rgba(255,255,255,0.06)'
          }}>
            <button 
              type="button" 
              onClick={onClose}
              className="tech-button"
              style={{ padding: '8px 16px' }}
            >
              取消
            </button>
            <button 
              type="submit" 
              className="tech-button tech-button-primary"
              style={{ padding: '8px 20px', boxShadow: '0 0 10px var(--primary-glow)' }}
            >
              確認儲存
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
