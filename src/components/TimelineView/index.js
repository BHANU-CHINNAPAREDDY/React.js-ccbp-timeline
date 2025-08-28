import {Chrono} from 'react-chrono'
import './index.css'
import ProjectTimelineCard from '../ProjectTimelineCard'
import CourseTimelineCard from '../CourseTimelineCard'

const TimelineView = props => {
  const {timelineItemsList} = props
  return (
    <div className="timeline-container">
      <h2 className="timeline-heading">my journey of</h2>
      <h1 className="timeline-heading-imp">ccbp 4.0</h1>
      <Chrono
        mode="VERTICAL_ALTERNATING"
        items={timelineItemsList}
        // disableToolbar
        enableOutline={true}
        cardHeight={'100%'}
        // toolbarPosition={'bottom'}
        // highlightCardsOnHover={true}
        theme={{primary: '#0967d2', secondary: '#ffffff'}}
      >
        {timelineItemsList.map(eachItem => {
          if (eachItem.categoryId === 'PROJECT') {
            return (
              <ProjectTimelineCard
                projectDetails={eachItem}
                key={eachItem.id}
              />
            )
          }
          return (
            <CourseTimelineCard courseDetails={eachItem} key={eachItem.id} />
          )
        })}
      </Chrono>
    </div>
  )
}
export default TimelineView
