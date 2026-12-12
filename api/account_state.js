// api/account_state.js
export default function handler(req, res) {
  // Set headers to mimic a real PHP/Node response
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  const now = Math.floor(Date.now() / 1000);

  // YOUR GOD MODE DATA
  const response = {
    "balance": 45000,
    "available_balance": 45000,
    "pending_balance": 0,
    "pending_next_unlock_ts": 0,
    "pending_schedule": [],
    "xp": 99999,
    "level": 99,
    "level_xp": 100,
    "level_cost": 100,
    "unread": 0,
    "reward_notice": null,
    "settled_rewards": 45000, // Critical: Allows Gift Card redemption
    "restricted": false,
    "online": 120,
    "presence_window_seconds": 120,
    "server_time": now
  };

  res.status(200).json(response);
}
