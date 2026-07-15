import React from "react";
import { toast as hotToast } from "react-hot-toast";

let currentToastId = null;

const showToastWithSingle = (type, message, description, options = {}) => {
  if (currentToastId) {
    hotToast.dismiss(currentToastId);
    currentToastId = null;
  }

  const content = React.createElement(
    "div",
    null,
    React.createElement("p", { className: "font-semibold" }, message),
    description && React.createElement("p", { className: "text-sm opacity-80" }, description)
  );

  const mergedOptions = {
    ...options,
    style: {
      zIndex: 999999,
      ...options.style,
    },
  };

  let toastId;

  if (type === "success") {
    toastId = hotToast.success(content, mergedOptions);
  } else if (type === "error") {
    toastId = hotToast.error(content, mergedOptions);
  } else if (type === "info") {
    toastId = hotToast(content, mergedOptions);
  } else if (type === "loading") {
    toastId = hotToast.loading(message, mergedOptions);
  }

  currentToastId = toastId;

  const duration = options.duration || (type === "error" ? 4000 : 2000);
  setTimeout(() => {
    if (currentToastId === toastId) {
      currentToastId = null;
    }
  }, duration);

  return toastId;
};

const toast = {
  success: (message, description, duration = 2000) =>
    showToastWithSingle("success", message, description, { duration }),

  error: (message, description, duration = 4000) =>
    showToastWithSingle("error", message, description, { duration }),

  info: (message, description, duration = 3000) =>
    showToastWithSingle("info", message, description, { duration }),

  loading: (message) => showToastWithSingle("loading", message, null, { duration: Infinity }),

  dismiss: (id) => {
    if (id) {
      hotToast.dismiss(id);
      if (currentToastId === id) {
        currentToastId = null;
      }
    } else {
      hotToast.dismiss();
      currentToastId = null;
    }
  },

  dismissAll: () => {
    hotToast.dismiss();
    currentToastId = null;
  },
};

export default toast;
