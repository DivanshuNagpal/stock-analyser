from flask import Flask, jsonify,  request
from stock_data import get_stock_data
from market_data import get_market_data
from market_status import get_market_status

app = Flask(__name__)


@app.route("/")
def home():
    return jsonify({
        "message": "Stock Analyser Backend Running",
        "success": True
    })


@app.route("/api/stock/<symbol>")
def get_stock(symbol):

    symbol = symbol.strip().upper().removesuffix(".NS")

    time_range = request.args.get("range", "1M").upper()

    valid_ranges = ["1W", "1M", "3M", "6M", "1Y", "5Y"]

    if time_range not in valid_ranges:
        return jsonify({
            "success": False,
            "message": "Invalid time range"
        }), 400

    try:
        result = get_stock_data(symbol, time_range)

        if result is None:
            return jsonify({
                "success": False,
                "message": "No stock data found"
            }), 404

        return jsonify({
            "success": True,
            "data": result
        }), 200

    except Exception:
        app.logger.exception("Stock data request failed")

        return jsonify({
            "success": False,
            "message": "Unable to fetch stock data"
        }), 502


@app.route("/api/market")
def market():

    try:
        cards = get_market_data()

        return jsonify(cards), 200

    except Exception:
        app.logger.exception("Market data request failed")

        return jsonify({
            "message": "Unable to fetch market data"
        }), 502

@app.route("/api/market/status")
def market_status():

    return jsonify(get_market_status())

if __name__ == "__main__":
    app.run(debug=True, port=5000)