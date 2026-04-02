// Write your code here
import './index.css'
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

class TeamMatches extends Component {
  state = {isLoading: true, teamMatchLists: {}, teamId: ''}

  componentDidMount() {
    this.getTeamMatchesLists()
  }

  getTeamMatchesLists = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    this.setState({teamId: id})
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    const formattedData = {
      teamBannerUrl: data.team_banner_url,
      // Pass the latest_match_details object directly, not as an array to map over
      latestMatchDetails: {
        umpires: data.latest_match_details.umpires,
        result: data.latest_match_details.result,
        manOfTheMatch: data.latest_match_details.man_of_the_match,
        id: data.latest_match_details.id,
        date: data.latest_match_details.date,
        venue: data.latest_match_details.venue,
        competingTeam: data.latest_match_details.competing_team,
        competingTeamLogo: data.latest_match_details.competing_team_logo,
        firstInnings: data.latest_match_details.first_innings,
        secondInnings: data.latest_match_details.second_innings,
        matchStatus: data.latest_match_details.match_status,
      },
      // Corrected the mapping for recentMatches
      recentMatches: data.recent_matches.map(eachMatch => ({
        umpires: eachMatch.umpires,
        result: eachMatch.result,
        manOfTheMatch: eachMatch.man_of_the_match,
        id: eachMatch.id,
        date: eachMatch.date,
        venue: eachMatch.venue,
        competingTeam: eachMatch.competing_team,
        competingTeamLogo: eachMatch.competing_team_logo,
        // Fixed the casing here to match the API response field name
        firstInnings: eachMatch.first_innings,
        secondInnings: eachMatch.second_innings, // Added missing secondInnings
        matchStatus: eachMatch.match_status,
      })),
    }

    this.setState({teamMatchLists: formattedData, isLoading: false})
  }

  render() {
    const {isLoading, teamMatchLists, teamId } = this.state
    const imageUrl = teamMatchLists.teamBannerUrl
    const teamClass = `team-match-bg-container ${teamId}`

    return (
      <div className={teamClass}>
        {isLoading ? (
          <div testid="loader" className={teamClass}>
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <div className={teamClass}>
            <img src={imageUrl} alt="team banner" className="banner" />
            <p className="latest-match">Latest Matches</p>

            <LatestMatch latestDetails={teamMatchLists.latestMatchDetails} />

            <ul className="team-match-list-container">
              {teamMatchLists.recentMatches.map(each => (
                <MatchCard matchCardDetails={each} key={each.id} />
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}

export default TeamMatches
