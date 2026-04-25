import { definePlugin } from "vue-toastification-3";
import "vue-toastification-3/dist/index.css";

export default definePlugin({
  // Opciones de configuración
  position: "top-right",
  timeout: 5000,
  closeOnClick: true,
  pauseOnFocusLoss: true,
  pauseOnHover: true,
  draggable: true,
  draggablePercent: 0.6,
  showCloseButtonOnHover: false,
  hideProgressBar: false,
  closeButton: "button",
  icon: true,
  rtl: false,

  // Estilos personalizados premium
  toastClassName: "custom-toast",
  bodyClassName: ["custom-toast-body"],
  progressBarClassName: "custom-progress-bar",
});
