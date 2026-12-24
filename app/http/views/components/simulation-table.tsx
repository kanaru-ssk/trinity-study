import type { SimulationMeta } from "../../../lib/simulation.ts";

type Props = {
  withdrawalRates: number[];
  simulationMeta: SimulationMeta[];
  simulationResults: number[][];
};

export function SimulationTable({ withdrawalRates, simulationMeta, simulationResults }: Props) {
  return (
    <div class="simulation-table">
      <table>
        <thead>
          <tr>
            <th />
            {withdrawalRates.map((rate) => (
              <th>{rate}%</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {simulationResults.map((resultsRow, i) => {
            const meta = simulationMeta[i]!;
            return (
              <tr>
                <th>
                  {meta.payoutPeriod} Year
                  <br />
                  (n={meta.numOfSimulation})
                </th>
                {resultsRow.map((result) => (
                  <td style={{ backgroundColor: getCellColor(result) }}>
                    {Math.floor(100 * result)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const getCellColor = (result: number): string => {
  const r = result < 0.5 ? 255 : 255 - 155 * 2 * (result - 0.5);
  const g = result > 0.5 ? 255 : 100 + 155 * 2 * result;
  const b = 100;

  return `rgb(${r},${g},${b})`;
};
