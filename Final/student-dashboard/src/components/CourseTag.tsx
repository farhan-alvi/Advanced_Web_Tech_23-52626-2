import PropTypes from "prop-types"

type CourseTagProps = {
    courseName: string,
    color: string
}

function CourseTag({ courseName, color }: CourseTagProps) {
    return (
        <span
            className="course-tag"
            style={{ backgroundColor: color }}
        >
            {courseName}
        </span>
    )
}

const CourseTagWithProps = Object.assign(CourseTag, {
    propTypes: {
        courseName: PropTypes.string.isRequired,
        color: PropTypes.string.isRequired
    }
})

export default CourseTagWithProps