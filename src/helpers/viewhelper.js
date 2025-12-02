function zeroPadding(num, digit) {
  return (('0'.repeat(digit)) + num).slice(-digit);
}

module.exports = {
  today: () => {
    let time = new Date();
    let year = time.getFullYear();
    let month = time.getMonth() + 1;
    let day = time.getDate();
    let hours = time.getHours();
    let minute = time.getMinutes();
    let seconds = time.getSeconds();

    let datetime_format = year + "-" + zeroPadding(month, 2) + "-" + zeroPadding(day, 2) + " " + zeroPadding(hours, 2) + ":" + zeroPadding(minute, 2) + ":" + zeroPadding(seconds, 2);

    return datetime_format;
  },
  zeroPadding
}