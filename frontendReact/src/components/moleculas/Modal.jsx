// src/components/moleculas/Modal.jsx
export default function Modal({ title, children, onClose, width = 720 }) {
  return (
    <div
      role="dialog" aria-modal="true"
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,.45)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: `min(${width}px, 94vw)`, maxHeight: '92vh',
          background: '#fff', color: '#2c3e50', borderRadius: 14, overflow: 'auto',
          boxShadow: '0 18px 60px rgba(0,0,0,.25)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'16px 20px', borderBottom:'1px solid #eef0f3' }}>
          <h3 style={{ margin:0, fontSize:18 }}>{title}</h3>
          <button onClick={onClose} style={{ border:0, background:'transparent', fontSize:20, cursor:'pointer' }}>✕</button>
        </div>
        <div style={{ padding: 18 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
