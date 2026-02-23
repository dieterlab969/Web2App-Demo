if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register("sw.js")
    .then(function(registration) {
      console.log("Service Worker registered with scope:" , registration.scope)
    }).catch(function(err) 
    {
      console.log('Service Worker registration failed:', err)
    })
}

const button = document.getElementById("notificationButton")
button.addEventListener("click", () => {
  Notification.requestPermission().then((result) => {
    if (result === "granted") {
      console.log("Notification permission granted by user")
    }
    else {
      console.log("Notification permission denied by user")
    }
  })
})

const newEncounterForm = document.getElementsByTagName("form")[0]
const serialNumberInput = document.getElementById("serial-number")
const pastEncounterContainer = document.getElementById("past-encounters")

// Add the storage key as an app-wide constant
const STORAGE_KEY = "encounter-tracker"

// Listen to form submissions.
newEncounterForm.addEventListener("submit", (event) => {
  event.preventDefault()
  const serialNumber = serialNumberInput.value
  if (!checkSerialNumberValid(serialNumber)) {
    return
  }
  storeNewEncounter(serialNumber)
  renderPastEncounters()
  newEncounterForm.reset()
})

function checkSerialNumberValid(serialNumber) {

  // must be 10 characters log
  if (serialNumber.length != 10) {
    alert("Invalid serial number, must be 10 characters long")
    return false
  }

  // check to see if it is already in storage
  const Encounters = getAllStoredEncounters()
  test = Encounters.find(item => item.serial == serialNumber)
  if (test) {
    alert("This canister has already been logged")
    return false
  }
  newEncounterForm.reset() 
  return true
}

function storeNewEncounter(serialNumber) {
  const Encounters = getAllStoredEncounters()
  Encounters.push({serial: serialNumber, lat: generateRandomLat(), lon:generateRandomLon()})
  Encounters.sort((a, b) => a.serial - b.serial)
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Encounters))
}

function getAllStoredEncounters() {
  const data = window.localStorage.getItem(STORAGE_KEY)
  const Encounters = data ? JSON.parse(data) : []
  console.dir(Encounters)
  console.log(Encounters)
  return Encounters
}

function renderPastEncounters() {
  const pastEncounterHeader = document.createElement("h2")
  const pastEncounterList = document.createElement("ul")
  const Encounters = getAllStoredEncounters()
  if (Encounters.length === 0) {
    return
  }
  pastEncounterContainer.textContent = ""
  pastEncounterHeader.textContent = "Canisters Encountered"

  Encounters.forEach((Encounter) => {
    const EncounterEl = document.createElement("li")
    EncounterEl.textContent = Encounter.serial + " at " + Encounter.lat + ", " + Encounter.lon
    pastEncounterList.appendChild(EncounterEl)
  })

  pastEncounterContainer.appendChild(pastEncounterHeader)
  pastEncounterContainer.appendChild(pastEncounterList)
}

// the next 3 functions simulate the GPS coordinates

function generateRandomLat() {
  var lat = randomNumber(370000, 380000)
  return lat / 10000
}

function generateRandomLon() {
  var lon = randomNumber(1070000, 1080000)
  return -(lon / 10000)
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min) + min);
}
const notificationButton = document.getElementById("notificationButton")
var notificationStatus = document.getElementById("notificationStatus")
if (Notification.permission == 'granted') {
  notificationButton.hidden = true
notificationStatus.innerHTML = "You are receiving push notifications.<br />To revoke, use the app/page info menu."

} else {
  notificationButton.hidden = false
}
renderPastEncounters()
