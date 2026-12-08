import { useTimer } from '../StateMachine';
import TopBar from './Topbar';
import ContentWithPoster from './ContentWithPoster';
import { useAocLeaderboardQuery } from '../store/api/adventofcode';

export default function AdventOfCode() {
  useTimer();
  const { data: leaderboard, isSuccess } = useAocLeaderboardQuery();

  const passedDays = Array(12)
    .fill(0)
    .map((_, index) => new Date().getDate() >= index + 1);

  if (!isSuccess) return <></>;

  return (
    <ContentWithPoster posterSrc={'./advent_of_code.png'}>
      <TopBar />
      <div>
        <h1 className="commits-title">Advent Of Code</h1>
        <table className="aoc-table">
          <thead>
            <tr>
              <th />
              <th>💯</th>
              <th>⭐️</th>
              {Array(12)
                .fill(0)
                .map((_, index) => (
                  <th
                    key={index}
                    className={`aoc-day ${passedDays[index] ? 'aoc-day-passed' : ''}`}
                  >
                    {index + 1}
                  </th>
                ))}
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((member, index) => (
              <tr key={index}>
                <td className="aoc-name">{member.name}</td>
                <td className="aoc-number">{member.local_score}</td>
                <td className="aoc-number">{member.stars}</td>
                {Array(12)
                  .fill(0)
                  .map((_, dayIndex) => {
                    const day = member.completion_day_level[dayIndex + 1];
                    let completionLevel = 0;
                    if (day?.['2']) {
                      completionLevel = 2;
                    } else if (day?.['1']) {
                      completionLevel = 1;
                    }
                    return (
                      <td
                        key={dayIndex}
                        className={`aoc-star aoc-level-${completionLevel}`}
                      >
                        ★
                      </td>
                    );
                  })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ContentWithPoster>
  );
}
