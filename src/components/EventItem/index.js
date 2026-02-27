// Write your code here
import './index.css'

const EventItem = props => {
  const {eventDetails, onToggleEvent, isActive} = props
  const {id, imageUrl, name, location} = eventDetails
  const onBtnClick = () => {
    onToggleEvent(id)
  }
  const activeBtnClassName = isActive ? 'active-img' : ''

  return (
    <li className="event-item">
      <button type="button" className="btn" onClick={onBtnClick}>
        <img
          src={imageUrl}
          alt="event"
          className={`event-img ${activeBtnClassName}`}
        />
      </button>
      <p className="event-name">{name}</p>
      <p className="event-location">{location}</p>
    </li>
  )
}

export default EventItem
