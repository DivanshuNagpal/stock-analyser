import yfinance as yf
import time
from threading import Condition

stock_cache = {}

CACHE_DURATION = 60
MAX_CACHE_SIZE = 100

cache_condition = Condition()
fetching = set()

def fetch_stock_data(symbol, time_range="1M"):

    periods = {
        "1W": "5d",
        "1M": "1mo",
        "3M": "3mo",
        "6M": "6mo",
        "1Y": "1y",
        "5Y": "5y"
    }

    stock = yf.Ticker(f"{symbol}.NS")

    data = stock.history(
        period=periods[time_range],
        interval="1d",
        auto_adjust=False
    )

    if data.empty:
        return None

    data = data.dropna(subset=["Close"])

    if data.empty:
        return None

    first_price = data["Close"].iloc[0]
    last_price = data["Close"].iloc[-1]

    change = last_price - first_price
    percentage = (change / first_price) * 100

    average = data["Close"].mean()
    high = data["High"].max()
    low = data["Low"].min()
    volume = data["Volume"].sum()

    labels = data.index.strftime("%d %b %Y").tolist()
    prices = data["Close"].round(2).tolist()

    return {
        "symbol": symbol,
        "range": time_range,
        "firstPrice": round(float(first_price), 2),
        "price": round(float(last_price), 2),
        "change": round(float(change), 2),
        "percentage": round(float(percentage), 2),
        "average": round(float(average), 2),
        "high": round(float(high), 2),
        "low": round(float(low), 2),
        "volume": int(volume),
        "labels": labels,
        "prices": prices
    }

def get_stock_data(symbol, time_range="1M"):

    symbol = symbol.strip().upper().removesuffix(".NS")
    time_range = time_range.upper()

    cache_key = f"{symbol}_{time_range}"

    with cache_condition:

        while cache_key in fetching:
            cache_condition.wait()

        current_time = time.monotonic()

        if cache_key in stock_cache:

            cached = stock_cache[cache_key]

            if current_time - cached["timestamp"] < CACHE_DURATION:

                print(f"CACHE HIT - {cache_key}")

                return cached["data"]

            del stock_cache[cache_key]

        fetching.add(cache_key)

    try:
        print(f"CACHE MISS - {cache_key}")

        data = fetch_stock_data(symbol, time_range)

        if data is not None:

            with cache_condition:

                if len(stock_cache) >= MAX_CACHE_SIZE:

                    oldest_key = min(
                        stock_cache,
                        key=lambda key: stock_cache[key]["timestamp"]
                    )

                    del stock_cache[oldest_key]

                stock_cache[cache_key] = {
                    "data": data,
                    "timestamp": time.monotonic()
                }

        return data

    finally:
        with cache_condition:

            fetching.discard(cache_key)
            cache_condition.notify_all()