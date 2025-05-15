export const formatedDate = (dateString) => {
  if (!dateString) return "Invalid Date";
  // Ensure ISO 8601 format by replacing the space with 'T'
  const isoFormattedDate = dateString.replace(" ", "T");
  const date = new Date(isoFormattedDate);

  if (isNaN(date.getTime())) return "Invalid Date"; // Check for invalid Date

  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const month = months[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const period = hours >= 12 ? "P.M" : "A.M";

  hours = hours % 12 || 12; // Convert to 12-hour format
  const formattedMinutes = minutes.toString().padStart(2, "0");

  return `${month} ${day}, ${year} | ${hours}:${formattedMinutes} ${period}`;
};
