'use client';

export default function Toast({ msg }: { msg: string }) {
  return (
    <div className="toast-el show" style={{ zIndex: 200 }}>
      {msg}
    </div>
  );
}
