import React from "react";

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 w-full max-w-md relative"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 dark:hover:text-white"
          onClick={onClose}
        >
          ✕
        </button>

        {title && (
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
            {title}
          </h2>
        )}

        <div className="text-gray-700 dark:text-gray-200">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
