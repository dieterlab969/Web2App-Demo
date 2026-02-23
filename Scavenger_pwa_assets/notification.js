function requestPermission() {
  if (Notification.permission === 'granted') {

    // Notifications are currently allowed
    notificationButton.hidden = true
    notificationStatus.innerHTML = "You are receiving push notifications.<br />To revoke, use the app/page info menu."

  } else {

    // Notifications are current not allowed, so let's try to request permission
    Notification.requestPermission().then(permission => {

      notificationButton.hidden = true
      // this will only work for the first time or if permission was reset
      if (permission === 'granted') {
        notificationStatus.innerHTML = "You are receiving push notifications.<br />To revoke, use the app/page info menu."
      }
      else {
        notificationStatus.innerHTML = "Unable to automatically set notification permission.<br />Use the app/page info menu."
      }
    });
  }
}

// Add an event listener to your notificationButton
notificationButton.addEventListener('click', requestPermission);