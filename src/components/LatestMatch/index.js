// Write your code here

import './index.css'

const LatestMatch = props => {
  const {latestDetails} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestDetails

  return (
    <div className="latest-match-container">
      <div className="left-match-container">
        <p className="latest-team-name">{competingTeam}</p>
        <p className="date">{date}</p>
        <p className="venue-result">{venue}</p>
        <p className="venue-result">{result}</p>
      </div>
      <div>
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="middle-logo"
        />
      </div>
      <div className="left-match-container">
        <h1 className="venue-result text-right">First Innings</h1>
        <p className="text">{firstInnings}</p>
        <h1 className="venue-result text-right">Second Innings</h1>
        <p className="text">{secondInnings}</p>
        <h1 className="venue-result text-right">Man Of The Match</h1>
        <p className="text">{manOfTheMatch}</p>
        <h1 className="venue-result text-right">Umpire</h1>
        <p className="text">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
