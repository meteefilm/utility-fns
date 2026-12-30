"use strict";

const { convertDate } = require("./ConvertUtil");
const { indexOfList } = require("./ArrayUtil");
const { NullString } = require("./NullUtil");
const { TH_CALENDAR_LOCALE } = require("./LocaleUtil");

const LOCAL_CONFIG = {
  TH: {
    firstDayOfWeek: 1,
    numthai: ["๐", "๑", "๒", "๓", "๔", "๕", "๖", "๗", "๘", "๙"],
    dayNames: [
      "อาทิตย์",
      "จันทร์",
      "อังคาร",
      "พุทธ",
      "พฤหัสบดี",
      "ศุกร์",
      "เสาร์",
    ],
    dayNamesShort: ["อา.", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส."],
    dayNamesMin: ["อา.", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส."],
    monthNames: [
      "มกราคม",
      "กุมภาพันธ์",
      "มีนาคม",
      "เมษายน",
      "พฤษภาคม",
      "มิถุนายน",
      "กรกฎาคม",
      "สิงหาคม",
      "กันยายน",
      "ตุลาคม",
      "พฤศจิกายน",
      "ธันวาคม",
    ],
    monthNamesShort: [
      "ม.ค.",
      "ก.พ.",
      "มี.ค",
      "เม.ย",
      "พ.ค",
      "มิ.ย",
      "ก.ค.",
      "ส.ค",
      "ก.ย.",
      "ต.ค.",
      "พ.ย.",
      "ธ.ค.",
    ],
    today: "วันนี้",
    clear: "ล้าง",
    dateFormat: "dd/mm/yyyy",
    weekHeader: "Sm",
  },
  EN: {
    firstDayOfWeek: 1,
    dayNames: [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    dayNamesShort: ["Sun.", "Mon.", "Tue.", "Wed.", "Tus.", "Fri.", "Sat."],
    monthNames: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    monthNamesShort: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
  },
};

LOCAL_CONFIG.TH = {
  ...LOCAL_CONFIG.TH,
  ...TH_CALENDAR_LOCALE,
};

const initData = {
  date: new Date(),
  type: true,
  regEx: true,
  regStr: "-",
}

/**
 * Main Convert Dete Fns
 */
const mainConvertDate = (date = "", time = false, format = 0) => {
  if (date && NullString(date) !== "" && date !== "null") {
    let cur_date = new Date(date);
    if (isNaN(cur_date.getTime())) {
      console.warn("Invalid date input:", date);
      return "";
    }

    let timezoneOffset = cur_date.getTimezoneOffset() / 60;
    cur_date.setHours(cur_date.getHours() - timezoneOffset);
    cur_date = cur_date.toISOString().replace("T", " ").replace("Z", "");

    let _data = cur_date.split(" ");
    let day = _data[0];
    if (day.split("-").length === 3 && format === 1) {
      let _day = _data[0].split("-");
      day = _day[2] + "-" + _day[1] + "-" + _day[0];
    }

    if (time === true) {
      return day + " " + _data[1].substring(0, _data[1].indexOf("."));
    } else {
      return day;
    }
  }

  return date;
};


const configDateTH = () => {
  return {
    ...LOCAL_CONFIG.TH,
    ...TH_CALENDAR_LOCALE,
  };
};

/**
 * * Get Data List of Date By LOCAL
 * ! day
 * ! month
 * ! year
 */
const getDayList = (LOCAL = "TH") => {
  let list = [];
  let localData = LOCAL_CONFIG[LOCAL];
  if (localData) {
    for (let i = 0; i < 7; i++) {
      let keyStr = "" + (i + 1);
      let data = {
        index: i,
        id: i + 1,
        value: keyStr,
        code: keyStr.padStart(2, "0"),
      };

      if (localData.dayNames) {
        data = {
          ...data,
          label: localData.dayNames[i],
        };
      }

      if (localData.dayNamesShort) {
        data = {
          ...data,
          short: localData.dayNamesShort[i],
        };
      }

      list.push(data);
    }
  }
  return list;
};

const getMonthList = (LOCAL = "TH") => {
  let list = [];
  let localData = LOCAL_CONFIG[LOCAL];
  if (localData) {
    for (let i = 0; i < 12; i++) {
      let keyStr = "" + (i + 1);
      let data = {
        index: i,
        id: i + 1,
        value: keyStr,
        code: keyStr.padStart(2, "0"),
      };

      if (localData.monthNames) {
        data = {
          ...data,
          label: localData.monthNames[i],
          full: keyStr.padStart(2, "0") + " - " + localData.monthNames[i],
        };
      }

      if (localData.monthNamesShort) {
        data = {
          ...data,
          short: localData.monthNamesShort[i],
          fullShort:
            keyStr.padStart(2, "0") + " - " + localData.monthNamesShort[i],
        };
      }

      list.push(data);
    }
  }
  return list;
};

const getYearList = (start = 0, end = 0, LOCAL = "TH") => {
  const list = [];
  let curYear = new Date().getFullYear();
  if (LOCAL === "TH") {
    curYear = curYear > 2500 ? curYear : curYear + 543;
    start = start > 0 && start < 2500 ? start + 543 : start;
    end = end > 0 && end < 2500 ? end + 543 : end;
  }
  start = start > 0 ? start : start < 0 ? curYear : curYear - 10;
  end = end > 0 ? end : end < 0 ? curYear : curYear + 10;

  let _start = start > end ? start : end;
  let _end = start > end ? end : start;

  for (let i = _start; i >= _end; i--) {
    list.push({
      value: i,
      revalue: _start > 2500 ? i - 543 : i + 543,
      label: i,

    });
  }

  return list;
};

/**
 * * Get single Data
 * ! Day
 * ! Month
 * ! Current Thai year
 */
const getDayData = (value = "", key = "value", name = "label", LOCAL = "TH") => {
  return indexOfList({ arr: getDayList(LOCAL), code: value, key, name })
};


const getMonthData = (value = "", key = "value", name = "label", LOCAL = "TH") => {
  return indexOfList({ arr: getMonthList(LOCAL), code: value, key, name })
};

const getCurYearTH = () => {
  return new Date().getFullYear() > 2500
    ? new Date().getFullYear()
    : new Date().getFullYear() + 543;
};

/**
 * Custom Date Function
 * * ADD Date
 */
const addDays = (date, days = 1) => {
  const newDate = new Date(Number(date));
  newDate.setDate(date.getDate() + days);
  return newDate;
};

const diffInDays = (date1, date2) => {
    const diff = Math.abs(date2.getTime() - date1.getTime());
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

const formatDateAPI = ({
  date = "",
  type = true,
  regEx = true,
  regStr = "-",
  format = 0,
} = initData) => {
  /**
   * type Formate
   * dateForm => 2,from,f
   * dateTo => 3,to,t
   * not show time => 0,false formatDateTH
   * normal : true,1,"",undefine, unsent
   */
  try {
    if (NullString(date) === "") {
      return "";
    } else {
      let data = NullString(date) !== "" ? date : new Date();
      data = new Date(date);
      type = typeof type === "string" ? type.toUpperCase() : type;
      switch (type) {
        case 2:
        case "FROM":
        case "F":
          data = mainConvertDate(data, false, format) + " 00:00:00";
          break;
        case 3:
        case "TO":
        case "T":
          data = mainConvertDate(data, false, format) + " 23:59:59";
          break;
        case false:
        case 0:
        case "R":
          data = mainConvertDate(data, false, format);
          break;
        case 1:
        case true:
        case "RT":
        case "RTS":
        default:
          data = mainConvertDate(data, true, format);
      }

      if (["R", "RT", "RTS"].includes(type)) {
        regEx = false
      }

      if (regEx === false || type === "R") {
        data = data.replace(/-/g, "").replace(/:/g, "");
        if (type === "RTS") {
          data = data.replace(/ /g, "");
        }
      } else {
        if (regStr !== "-") {
          data = data.replace(/-/g, regStr);
        }
      }
      return data;
    }
  } catch (e) {
    return date
  }
};

const formatDateTH = ({ date = "", type = false } = { ...initData, type: false }) => {
  if (date && NullString(date) !== "" && date !== "null") {
    let cur_date = new Date(date);
    let timezoneOffset = cur_date.getTimezoneOffset() / 60;
    cur_date.setHours(cur_date.getHours() - timezoneOffset);
    cur_date = cur_date.toISOString().replace("T", " ").replace("Z", "");

    let _data = cur_date.split(" ");
    let _inDay = _data[0].split("-");

    if (type === true) {
      return _inDay[2] + "/" + _inDay[1] + "/" + (parseInt(_inDay[0]) + 543) + " " + _data[1].substring(0, _data[1].indexOf("."));
    } else {
      return _inDay[2] + "/" + _inDay[1] + "/" + (parseInt(_inDay[0]) + 543);
    }
  }

  return date;
};

const formatDateTHSession = ({ date = "", type = false, format = 0 } = { ...initData, type: false }) => {
  if (date && NullString(date) !== "" && date !== "null") {
    let cur_date = new Date(date);
    let timezoneOffset = cur_date.getTimezoneOffset() / 60;
    cur_date.setHours(cur_date.getHours() - timezoneOffset);
    cur_date = cur_date.toISOString().replace("T", " ").replace("Z", "");

    let _data = cur_date.split(" ");
    let _inDay = _data[0].split("-");
    let newDate = ""
    if (format === 1) {
      newDate += (parseInt(_inDay[0]) + 543) + _inDay[1] + _inDay[2]
    } else {
      newDate += _inDay[1] + _inDay[2] + (parseInt(_inDay[0]) + 543)

    }
    if (type === true) {
      return newDate + " " + _data[1].substring(0, _data[1].indexOf("."));
    } else {
      return newDate;
    }

  }

  return date;
};


const formatDateInt = ({ date = "", type = false } = { ...initData, type: false }) => {
  let data = "";
  if (date !== undefined && date !== null) {
    if (type === true) {
    data = mainConvertDate(date, type).replace(/-/g, "").replace(/:/g, "");
  } else {
      data = mainConvertDate(date, type).replace(/-/g, "");
  }
  }
  return data;
};

const formatDateTime = (date, options = {}) => {
  return formatDateAPI({ date, type: true, ...options });
};

const formatDateOnly = (date, options = {}) => {
  return formatDateAPI({ date, type: false, ...options });
};

const formatDateCompact = (date, withTime = false) => {
  return formatDateAPI({ date, type: withTime ? "RTS" : "R" });
};

const formatThaiDate = (date, withTime = false) => {
  return formatDateTH({ date, type: withTime });
};

// Parse calendar fields before native Date can roll invalid days into the next month.
const timestampPattern = /^(\d{4}-\d{2}-\d{2})(?:[ T]([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d)(?:\.(\d{1,3}))?)?(Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?)?$/;

const toTimestamp = (value) => {
  if (typeof value === "string") {
    const match = timestampPattern.exec(value.trim());
    if (!match) return null;
    const [, day, hour, minute, second = "00", fraction = "", zone = "Z"] = match;
    const calendar = convertDate(day + "T00:00:00Z");
    if (!calendar || calendar.toISOString().slice(0, 10) !== day) return null;
    if (!hour) return calendar.getTime();
    value = day + "T" + hour + ":" + minute + ":" + second + "." + fraction.padEnd(3, "0") + zone;
  }
  const date = convertDate(value);
  return date ? date.getTime() : null;
};

const sortByDate = (items, key, direction = "asc") => {
  if (!Array.isArray(items)) return [];
  const order = direction === "desc" ? -1 : 1;
  return items
    .map(row => ({ row, time: toTimestamp(row?.[key]) }))
    .sort((a, b) => {
      if (a.time === null) return b.time === null ? 0 : 1;
      if (b.time === null) return -1;
      return order * (a.time - b.time);
    })
    .map(entry => entry.row);
};

const parseDateInt = (value, format = "auto") => {
  try {
    const ConvertUtil = require("./ConvertUtil");
    return ConvertUtil.convertDateInt(value, format);
  } catch (error) {
    return "";
  }
};


module.exports = {
  configDateTH,
  getDayList,
  getMonthList,
  getYearList,
  getDayData,
  getMonthData,
  getCurYearTH,
  addDays,
  diffInDays,
  formatDateAPI,
  formatDateTime,
  formatDateOnly,
  formatDateCompact,
  formatThaiDate,
  formatDateTH,
  formatDateTHSession,
  formatDateInt,
  toTimestamp,
  sortByDate,
  parseDateInt
}
