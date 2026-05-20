import React from 'react';
import { 
  Trophy, 
  Activity, 
  Layers, 
  TrendingUp 
} from 'lucide-react';

export default function StatsSection({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const inProgress = tasks.filter(t => t.status === 'in_progress').length;
  
  // 計算完成度百分比
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  // 擬真的生產力指數計算 (結合完成率、高優先級權重)
  const calculateProductivity = () => {
    if (total === 0) return 0;
    const highTasks = tasks.filter(t => t.priority === 'high');
    const highCompleted = highTasks.filter(t => t.status === 'completed').length;
    
    // 高優先任務比重較高
    const highWeight = highTasks.length > 0 ? (highCompleted / highTasks.length) * 40 : 40;
    const baseWeight = (completed / total) * 60;
    return Math.round(baseWeight + highWeight);
  };

  const productivityScore = calculateProductivity();

  // 生產力對應的等級與狀態
  const getProductivityStatus = (score) => {
    if (score === 0) return { title: '未初始化', color: 'var(--text-muted)' };
    if (score < 40) return { title: '效能低落', color: 'var(--danger-color)' };
    if (score < 75) return { title: '穩定運作', color: 'var(--warning-color)' };
    if (score < 95) return { title: '高效輸出', color: 'var(--primary-color)' };
    return { title: '極限超頻', color: 'var(--success-color)' };
  };

  const prodStatus = getProductivityStatus(productivityScore);

  // 用於繪製 SVG 科技波形圖的座標
  const generateSparklinePath = () => {
    // 基於任務狀態計算波段
    if (total === 0) return "M 0 30 Q 25 30 50 30 T 100 30";
    
    const points = [35];
    // 虛擬波形插值
    tasks.slice(-5).forEach((t, i) => {
      let offset = 30;
      if (t.status === 'completed') offset -= 15; // 升起
      if (t.status === 'in_progress') offset -= 5;
      if (t.status === 'pending') offset += 10;   // 下降
      points.push(offset);
    });
    
    while(points.length < 6) {
      points.push(30);
    }
    
    return `M 0 ${points[0]} C 20 ${points[1]}, 40 ${points[2]}, 60 ${points[3]}, 80 ${points[4]}, 100 ${points[5]}`;
  };

  const stats = [
    {
      title: '排程總量',
      value: total,
      subtext: '個待處理節點',
      icon: <Layers size={20} color="var(--primary-color)" />,
      glowColor: 'var(--primary-glow)',
      bgColor: 'linear-gradient(135deg, rgba(168, 85, 247, 0.05), rgba(168, 85, 247, 0.01))',
      borderColor: 'rgba(168, 85, 247, 0.15)'
    },
    {
      title: '同步執行中',
      value: inProgress,
      subtext: '系統線程活躍',
      icon: <Activity size={20} color="var(--warning-color)" />,
      glowColor: 'var(--warning-glow)',
      bgColor: 'linear-gradient(135deg, rgba(245, 158, 11, 0.05), rgba(245, 158, 11, 0.01))',
      borderColor: 'rgba(245, 158, 11, 0.15)'
    },
    {
      title: '已解鎖任務',
      value: completed,
      subtext: `任務達成率 ${completionRate}%`,
      icon: <Trophy size={20} color="var(--success-color)" />,
      glowColor: 'var(--success-glow)',
      bgColor: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(16, 185, 129, 0.01))',
      borderColor: 'rgba(16, 185, 129, 0.15)'
    },
    {
      title: '生產力指數',
      value: `${productivityScore}%`,
      subtext: `運作狀態：${prodStatus.title}`,
      icon: <TrendingUp size={20} color="var(--accent-color)" />,
      glowColor: 'var(--accent-glow)',
      bgColor: 'linear-gradient(135deg, rgba(236, 72, 153, 0.05), rgba(236, 72, 153, 0.01))',
      borderColor: 'rgba(236, 72, 153, 0.15)',
      isGraph: true
    }
  ];

  return (
    <section style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '16px',
      width: '100%'
    }}>
      {stats.map((stat, i) => (
        <div 
          key={i} 
          className="glass-panel" 
          style={{
            padding: '20px',
            borderRadius: '16px',
            background: stat.bgColor,
            borderColor: stat.borderColor,
            boxShadow: `0 4px 20px rgba(0,0,0,0.15), 0 0 10px ${stat.glowColor}22`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* 微型網格背景 */}
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.01) 1px, transparent 1px)',
            backgroundSize: '10px 10px',
            pointerEvents: 'none'
          }}></div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', zIndex: 1 }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              {stat.title}
            </span>
            <span className="font-orbitron" style={{ 
              fontSize: '1.8rem', 
              fontWeight: 800, 
              color: 'var(--text-primary)',
              textShadow: `0 0 10px ${stat.glowColor}`
            }}>
              {stat.value}
            </span>
            <span style={{ fontSize: '0.65rem', color: stat.isGraph ? prodStatus.color : 'var(--text-muted)', fontWeight: 500 }}>
              {stat.subtext}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', zIndex: 1 }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255,255,255,0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 0 8px ${stat.glowColor}22`
            }}>
              {stat.icon}
            </div>

            {/* 如果是生產力，多顯示一個迷你的 SVG 科技波動圖 */}
            {stat.isGraph && (
              <svg width="60" height="30" style={{ marginTop: '4px', filter: 'drop-shadow(0 0 3px var(--accent-glow))' }}>
                <defs>
                  <linearGradient id="sparklineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="var(--accent-color)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="var(--accent-color)" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path
                  d={generateSparklinePath() + " L 100 40 L 0 40 Z"}
                  fill="url(#sparklineGrad)"
                />
                <path
                  d={generateSparklinePath()}
                  fill="none"
                  stroke="var(--accent-color)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
