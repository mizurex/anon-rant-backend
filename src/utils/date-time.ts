export function getFormattedDateTime() {
    const now = new Date();
    const weekday = now.toLocaleDateString('en-US', { weekday: 'short' });
    const date = now.toLocaleDateString('en-US', { year: '2-digit', month: '2-digit', day: '2-digit' });
    const time = now.toLocaleTimeString('en-US', { hour12: false });
    return `${date}(${weekday})${time}`;
}