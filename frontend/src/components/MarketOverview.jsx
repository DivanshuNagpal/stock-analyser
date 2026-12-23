import MarketCard from "./MarketCard";

const marketData = [
  {
    name: "NIFTY 50",
    value: 25061.00,
    change: 0.82
  },
  {
    name: "SENSEX",
    value: 82445.21,
    change: 0.67
  },
  {
    name: "BANK NIFTY",
    value: 56231.45,
    change: -0.34
  },
  {
    name: "NIFTY IT",
    value: 38142.80,
    change: 1.24
  },
  {
    name: "NIFTY MIDCAP 100",
    value: 58924.65,
    change: -0.56
  }
];

function MarketOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2
                    lg:grid-cols-3 xl:grid-cols-5 gap-5 mt-6">

      {marketData.map((market) => (
        <MarketCard
          key={market.name}
          name={market.name}
          value={market.value}
          change={market.change}
        />
      ))}

    </div>
  );
}

export default MarketOverview;