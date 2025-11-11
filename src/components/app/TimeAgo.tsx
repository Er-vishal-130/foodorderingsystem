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
    setTimeAgo(formatDistanceToNow(timestamp, { addSuffix: true }));
  }, [timestamp]);

  if (!timeAgo) {
    // Render nothing on the server and initial client render to prevent mismatch.
    return null; 
  }

  return <span>{timeAgo}</span>;
}
