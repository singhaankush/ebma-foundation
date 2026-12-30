import React from 'react';

// Update this link anytime with your EBMA Foundation WhatsApp or redirect link
const WHATSAPP_LINK = 'https://wa.me/919620002481';

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with EBMA Foundation on WhatsApp"
      title="Chat with us on WhatsApp"
      className="whatsapp-float-btn"
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.353.615 4.651 1.784 6.678L2.667 29.333l6.827-1.79a13.28 13.28 0 0 0 6.51 1.694h.006c7.363 0 13.323-5.973 13.323-13.337 0-3.562-1.387-6.912-3.906-9.431a13.255 13.255 0 0 0-9.423-3.802zm0 24.337h-.005a11.06 11.06 0 0 1-5.637-1.544l-.404-.24-4.051 1.063 1.081-3.949-.263-.419a11.04 11.04 0 0 1-1.695-5.911c0-6.115 4.974-11.09 11.094-11.09 2.963 0 5.747 1.155 7.84 3.25a11.02 11.02 0 0 1 3.244 7.843c0 6.116-4.974 11.007-11.204 11.007zm6.082-8.248c-.333-.167-1.972-.973-2.278-1.084-.305-.111-.528-.167-.75.167-.222.333-.861 1.084-1.055 1.306-.195.222-.389.25-.722.083-.333-.167-1.407-.519-2.68-1.654-.99-.884-1.659-1.976-1.853-2.309-.195-.333-.021-.513.146-.68.15-.149.333-.389.5-.583.167-.195.222-.333.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.27-.649-.545-.561-.75-.571-.195-.01-.417-.012-.639-.012-.222 0-.583.083-.889.417-.305.333-1.167 1.139-1.167 2.778 0 1.639 1.194 3.223 1.361 3.445.167.222 2.35 3.588 5.693 5.032.795.344 1.416.549 1.9.702.799.254 1.525.218 2.1.132.64-.096 1.972-.806 2.25-1.584.278-.778.278-1.445.195-1.584-.083-.139-.306-.222-.639-.389z" />
      </svg>

      <style>{`
        .whatsapp-float-btn {
          position: fixed;
          right: 22px;
          bottom: 22px;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background: #25d366;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 24px rgba(37, 211, 102, 0.42), 0 4px 12px rgba(0, 0, 0, 0.16);
          z-index: 1100;
          text-decoration: none;
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
        }
        .whatsapp-float-btn:hover {
          background: #20ba5a;
          transform: translateY(-3px) scale(1.06);
          box-shadow: 0 12px 28px rgba(37, 211, 102, 0.52), 0 6px 16px rgba(0, 0, 0, 0.2);
        }
        @media (max-width: 640px) {
          .whatsapp-float-btn {
            right: 16px;
            bottom: 16px;
            width: 54px;
            height: 54px;
          }
        }
      `}</style>
    </a>
  );
}
