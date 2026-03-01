export const formatTime = (epoch) => {
  if (!epoch) return "N/A";
  return new Date(epoch).toLocaleString();
};

export const formatTimeShort = (epoch) => {
  if (!epoch) return "N/A";
  return new Date(epoch).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
};

export const formatDate = (epoch) => {
  if (!epoch) return "N/A";
  return new Date(epoch).toLocaleDateString();
};
