import './index.css'

const MatchCard = props => {
  const {matchCardDetails} = props
  const {matchStatus, result, competingTeam, competingTeamLogo} =
    matchCardDetails
  const isWin = matchStatus === 'Lost' ? 'red' : 'green'
  return (
    <li className="card-bg">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="card-img"
      />
      <p className="card-team-name">{competingTeam}</p>
      <p className="card-result">{result}</p>
      <p className={`card-status ${isWin}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
