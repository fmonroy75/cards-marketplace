import { ref } from "vue";

type NotificationType = "success" | "error" | "info" | "warning";

interface Notification {
  id: number;
  message: string;
  type: NotificationType;
  duration?: number;
}

export function useNotification() {
  const notifications = ref<Notification[]>([]);
  let nextId = 0;

  const show = (message: string, type: NotificationType = "info", duration = 3000) => {
    const id = nextId++;
    const notification: Notification = { id, message, type, duration };

    notifications.value.push(notification);

    setTimeout(() => {
      notifications.value = notifications.value.filter((n) => n.id !== id);
    }, duration);

    return id;
  };

  const success = (message: string, duration?: number) => show(message, "success", duration);
  const error = (message: string, duration?: number) => show(message, "error", duration);
  const info = (message: string, duration?: number) => show(message, "info", duration);
  const warning = (message: string, duration?: number) => show(message, "warning", duration);

  const remove = (id: number) => {
    notifications.value = notifications.value.filter((n) => n.id !== id);
  };

  return {
    notifications,
    show,
    success,
    error,
    info,
    warning,
    remove,
  };
}
