"use client";

import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

interface TimeAgoProps {
  timestamp: Date;
}

export function TimeAgo({ timestamp }: TimeAgoProps) {
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    // This code will only run on the client, after the initial render.
    setTimeAgo(formatDistanceToNow(new Date(timestamp), { addSuffix: true }));
  }, [timestamp]);

  // Render nothing on the server and initial client render.
  // The value will be populated in the useEffect hook.
  if (!timeAgo) {
    return null; 
  }

  return <span>{timeAgo}</span>;
}
