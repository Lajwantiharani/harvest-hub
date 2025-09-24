import React, { useEffect, useState } from 'react';
import { List, ListItem, ListItemText } from '@mui/material';
import axios from 'axios';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    axios.get('/api/notifications')
      .then(res => setNotifications(res.data))
      .catch(console.error);
  }, []);

  return (
    <List>
      {notifications.map((notif, index) => (
        <ListItem key={index}>
          <ListItemText primary={notif.message} secondary={notif.date} />
        </ListItem>
      ))}
    </List>
  );
};

export default Notifications;