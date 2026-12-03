import Swal from 'sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'

const alertTheme = {
  background: '#0b1511',
  color: '#e5e7eb',
  buttonsStyling: false,
  customClass: {
    popup: 'aci-swal-popup',
    title: 'aci-swal-title',
    htmlContainer: 'aci-swal-content',
    confirmButton: 'aci-swal-confirm',
    cancelButton: 'aci-swal-cancel',
    timerProgressBar: 'aci-swal-progress'
  }
}

export function showAlert(options) {
  return Swal.fire({
    ...alertTheme,
    confirmButtonText: 'Mengerti',
    ...options
  })
}

export function showActionToast({ icon = 'success', title, text }) {
  return Swal.fire({
    ...alertTheme,
    toast: true,
    position: 'top-end',
    icon,
    title,
    text,
    timer: 2600,
    timerProgressBar: true,
    showConfirmButton: false,
    showCloseButton: true,
    customClass: {
      ...alertTheme.customClass,
      popup: 'aci-swal-popup aci-swal-toast',
      closeButton: 'aci-swal-close'
    },
    didOpen: toast => {
      toast.addEventListener('mouseenter', Swal.stopTimer)
      toast.addEventListener('mouseleave', Swal.resumeTimer)
    }
  })
}
