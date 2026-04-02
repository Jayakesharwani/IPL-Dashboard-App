// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import TeamCard from '../TeamCard'

import './index.css'

class Home extends Component {
  state = {isLoading: true, teamsLists: []}

  componentDidMount() {
    this.getMatchesList()
  }

  getMatchesList = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()
    const formattedData = data.teams.map(each => ({
      name: each.name,
      id: each.id,
      teamImageUrl: each.team_image_url,
    }))

    this.setState({isLoading: false, teamsLists: formattedData})
  }

  renderLoader = () => (
    <div testid="loader">
      <Loader type="Oval" color="#ffffff" height={50} width={50} />
    </div>
  )

  renderMatchcards = () => {
    const {teamsLists} = this.state

    return (
      <ul className="home-list-container">
        {teamsLists.map(eachTeam => (
          <TeamCard key={eachTeam.id} teamListsDetails={eachTeam} />
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading} = this.state
    return (
      <div className="home-bg-container">
        <div className="heading-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            alt="ipl logo"
            className="home-logo"
          />
          <h1 className="home-heading">IPL Dashboard</h1>
        </div>
        <div className="below-container">
          {isLoading ? this.renderLoader() : this.renderMatchcards()}
        </div>
      </div>
    )
  }
}

export default Home
