import React, { useState } from "react";
import ConfirmationDialog from "./ConfirmationDialog";

const ActionButton = () => {
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleActionClick = () => {
    setDialogOpen(true);
  };

  const handleConfirm = () => {
    setDialogOpen(false);
    setMessage("✅ Action confirmed!");
  };

  const handleClose = () => {
    setDialogOpen(false);
    setMessage("❌ Action canceled.");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <button
        onClick={handleActionClick}
        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
      >
        Perform Action
      </button>

      {message && <p className="mt-6 text-lg font-medium text-gray-700">{message}</p>}

      <ConfirmationDialog
        isOpen={isDialogOpen}
        onClose={handleClose}
        onConfirm={handleConfirm}
        message="Are you sure you want to perform this action?"
      />
    </div>
  );
};

export default ActionButton;
