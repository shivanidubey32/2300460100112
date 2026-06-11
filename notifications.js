
const WEIGHTS = {
  placement: 3,   // Highest priority
  resume: 2,      // Medium priority
  event: 1,       // Lowest priority
};


let notifications = [
  { id: 1, type: "event", unread: true, timestamp: new Date("2026-06-10T10:00:00") },
  { id: 2, type: "placement", unread: true, timestamp: new Date("2026-06-11T09:00:00") },
  { id: 3, type: "resume", unread: true, timestamp: new Date("2026-06-11T08:30:00") },
  { id: 4, type: "event", unread: false, timestamp: new Date("2026-06-11T07:00:00") },
  { id: 5, type: "placement", unread: true, timestamp: new Date("2026-06-11T12:00:00") },
  { id: 6, type: "resume", unread: true, timestamp: new Date("2026-06-11T11:00:00") },
  { id: 7, type: "event", unread: true, timestamp: new Date("2026-06-09T15:00:00") },
  { id: 8, type: "placement", unread: true, timestamp: new Date("2026-06-11T13:00:00") },
  { id: 9, type: "resume", unread: true, timestamp: new Date("2026-06-11T12:30:00") },
  { id: 10, type: "event", unread: true, timestamp: new Date("2026-06-11T06:00:00") },
  { id: 11, type: "placement", unread: true, timestamp: new Date("2026-06-11T13:30:00") },
  { id: 12, type: "resume", unread: true, timestamp: new Date("2026-06-11T13:20:00") },
];


function calculateScore(notification) {
  return WEIGHTS[notification.type] * 1000000000 + notification.timestamp.getTime();
}

// Function to get top N unread notifications
function getTopNotifications(n = 10) {
  return notifications
    .filter((n) => n.unread)
    .sort((a, b) => calculateScore(b) - calculateScore(a))
    .slice(0, n);
}


console.log("Top 10 Affordmed Placement Notifications:");
console.log(getTopNotifications(10));
