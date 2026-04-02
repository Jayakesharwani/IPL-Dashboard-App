// Write your code here
import './index.css'
import {Link} from 'react-router-dom'

const TeamCard = props => {
  const {teamListsDetails} = props
  const {name, id, teamImageUrl} = teamListsDetails

  return (
    <Link to={`/team-matches/${id}`}>
      <li className="match-card-container">
        <img src={teamImageUrl} alt={`${name}`} className="team-card-image" />
        <p className="team-name">{name}</p>
      </li>
    </Link>
  )
}

export default TeamCard
