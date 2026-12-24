import yfinance as yf
from concurrent.futures import ThreadPoolExecutor
import logging
import math
import time
from threading import Lock

indices = {
    "NIFTY 50": "^NSEI",
    "SENSEX": "^BSESN",
    "BANK NIFTY": "^NSEBANK",
    "NIFTY IT": "^CNXIT",
    "NIFTY MIDCAP 100": "NIFTY_MIDCAP_100.NS"
}

market_cache = {
    "data": None,
    "timestamp": 0
}

CACHE_DURATION = 60

cache_lock = Lock()

def get_index(item):

    name, ticker = item

    try:
        index = yf.Ticker(ticker)

        data = index.history(
            period="1d",
            interval="1d",
            auto_adjust=False
        )

        closes = data["Close"].dropna()

        latest = float(closes.iloc[-1])

        previous = float(
            index.history_metadata["chartPreviousClose"]
        )

        if not (0 < previous < math.inf and 0 < latest < math.inf):
            raise ValueError("Invalid price")

        change = ((latest - previous) / previous) * 100

        return {
            "name": name,
            "value": round(latest, 2),
            "change": round(change, 2),
            "date": closes.index[-1].strftime("%d %b %Y")
        }

    except Exception:
        logging.exception("Could not fetch %s", ticker)

        return {
            "name": name,
            "value": None
        }


def get_market_data():

    with cache_lock:

        current_time = time.monotonic()

        if (
            market_cache["data"] is not None
            and current_time - market_cache["timestamp"] < CACHE_DURATION
        ):
            print("CACHE HIT - Returning stored market data")

            return market_cache["data"]

        print("CACHE MISS - Fetching from Yahoo Finance")

        with ThreadPoolExecutor(max_workers=5) as pool:

            data = list(
                pool.map(get_index, indices.items())
            )

        if all(item["value"] is not None for item in data):

            market_cache["data"] = data

            market_cache["timestamp"] = time.monotonic()

        return data