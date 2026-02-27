// Write your code here
import {Component} from 'react'
import './index.css'

const registrationStatusValues = {
  initial: 'INITIAL',
  registered: 'REGISTERED',
  yetToRegister: 'YET_TO_REGISTER',
  registrationClosed: 'REGISTRATIONS_CLOSED',
}

class ActiveEventRegistartionDetails extends Component {
  renderinitialView = () => (
    <p className="status">
      Click on an event, to view its registration details
    </p>
  )

  renderRegisteredView = () => (
    <div className="registered-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-regestered-img.png"
        alt="registered"
        className="registered-image"
      />
      <h1 className="status">You have already registered for the event</h1>
    </div>
  )

  renderRegistrationClosedView = () => (
    <div className="registered-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-registrations-closed-img.png "
        alt="registrations closed"
        className="registered-closed-image"
      />
      <h1 className="status">Registrations are Closed Now!</h1>
      <p className="desc">
        Stay tuned. We will reopen <br /> this registartions soon!
      </p>
    </div>
  )

  renderyetToRegisterView = () => (
    <div className="registered-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-register-img.png"
        alt="yet to register"
        className="registered-closed-image"
      />
      <p className="desc-1">
        A live performance brings so much to your relationship with dance.
        Seeing dance live can often make you fall totally in love with this
        beautiful art form.
      </p>
      <button type="button" className="register-btn">
        Register Here
      </button>
    </div>
  )

  render() {
    const {activeStatus} = this.props
    switch (activeStatus) {
      case registrationStatusValues.registered:
        return this.renderRegisteredView()
      case registrationStatusValues.yetToRegister:
        return this.renderyetToRegisterView()
      case registrationStatusValues.registrationClosed:
        return this.renderRegistrationClosedView()
      default:
        return this.renderinitialView()
    }
  }
}

export default ActiveEventRegistartionDetails
