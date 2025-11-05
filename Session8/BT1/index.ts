export{};
enum WeekDays {
  Monday = "Thứ Hai",
  Tuesday = "Thứ Ba",
  Wednesday = "Thứ Tư",
  Thursday = "Thứ Năm",
  Friday = "Thứ Sáu",
  Saturday = "Thứ Bảy",
  Sunday = "Chủ Nhật"
}

function printWeekDays(days: typeof WeekDays) {
  for (const key in days) {
    console.log(days[key as keyof typeof WeekDays]);
  }
}

printWeekDays(WeekDays);
