 Notification System Design – Stage1 (Affordmed Placement)

 Objective
The Affordmed campus notifications application receives a high volume of alerts. Users reported losing track of important updates. To solve this, we introduce a **Priority Inbox** that always displays the top *n* most important unread notifications (n = 10, 15, 20, based on user choice).

Priority Criteria
Notifications are ranked using two factors:
1. Weight (Importance by Type)
   - Placement → Highest priority (weight = 3)
   - Resume → Medium priority (weight = 2)
   - Event → Lowest priority (weight = 1)

2. Recency
   - More recent notifications are prioritized within the same weight category.

Scoring Formula
Each notification is assigned a **priority score**:


- The constant ensures weight dominates over time differences.
- Example: Placement notifications always outrank Resume/Event, but among placements, the most recent comes first.

 Implementation
- Code written in **JavaScript (Node.js)**.
- Function `getTopNotifications(n)` filters unread notifications, sorts them by score, and returns the top *n*.

 Efficient Maintenance
Since new notifications keep arriving:
- Use a **min-heap (priority queue)** of size *n*.
- Steps:
  1. Insert new notification with its score.
  2. If heap size < n → keep it.
  3. If heap size = n and new score > min → replace the min.
- This ensures **O(log n)** insertion and avoids re-sorting the entire list.

 Deliverables
1. **Code file**: `notifications.js`
2. **Screenshots**: Console output showing top *n* notifications.
3. **Design file**: `notification_system_design.md` (this document)

 Benefits
- Users always see the most relevant Affordmed placement notifications first.
- Scalable and efficient as notification volume grows.
- Flexible: user can choose top 10, 15, or 20.

---
