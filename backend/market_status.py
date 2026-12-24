from datetime import datetime, time
from zoneinfo import ZoneInfo

IST = ZoneInfo("Asia/Kolkata")

MARKET_HOLIDAYS = {
    # 2026
    "2026-01-26",
    "2026-03-03",
    "2026-03-26",
    "2026-03-31",
    "2026-04-03",
    "2026-04-14",
    "2026-05-01",
    "2026-05-28",
    "2026-06-26",
    "2026-09-14",
    "2026-10-02",
    "2026-10-20",
    "2026-11-10",
    "2026-11-24",
    "2026-12-25",

    # 2027
    "2027-01-26",
    "2027-03-10",
    "2027-03-22",
    "2027-03-26",
    "2027-04-14",
    "2027-04-15",
    "2027-04-19",
    "2027-05-17",
    "2027-06-16",
    "2027-10-29"
}


def get_market_status():

    now = datetime.now(IST)

    current_time = now.time()
    current_date = now.date().isoformat()

    opening_time = time(9, 15)
    closing_time = time(15, 30)

    is_weekend = now.weekday() >= 5
    is_holiday = current_date in MARKET_HOLIDAYS

    if now.year not in (2026, 2027):
        status = "Unknown"
        reason = "Calendar needs updating"

    elif is_weekend:
        status = "Closed"
        reason = "Weekend"

    elif is_holiday:
        status = "Closed"
        reason = "Trading Holiday"

    elif opening_time <= current_time < closing_time:
        status = "Open"
        reason = "Trading Hours"

    else:
        status = "Closed"
        reason = "Outside Trading Hours"

    return {
        "status": status,
        "isOpen": status == "Open",
        "reason": reason,
        "time": now.strftime("%I:%M:%S %p"),
        "date": current_date
    }