import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { courseApi, inscriptionApi } from '../../services/api';
import '../student/StudentDashboard.css';

const CourseBrowser = () => {
    const { user } = useAuth();
    const [courses, setCourses] = useState([]);
    const [enrolledCourseIds, setEnrolledCourseIds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchCourses();
    }, [user]);

    const fetchCourses = async () => {
        try {
            setLoading(true);

            // Fetch all courses
            const coursesRes = await courseApi.getAll();
            setCourses(coursesRes.data);

            // Fetch enrolled courses
            const inscriptionsRes = await inscriptionApi.getByStudent(user.id);
            const enrolledIds = inscriptionsRes.data.map(i => i.coursId);
            setEnrolledCourseIds(enrolledIds);

        } catch (error) {
            console.error('Error fetching courses:', error);
            setMessage({ type: 'error', text: 'Failed to load courses' });
        } finally {
            setLoading(false);
        }
    };

    const handleEnroll = async (courseId) => {
        try {
            setEnrolling(courseId);

            await inscriptionApi.enroll({
                etudiantId: user.id,
                coursId: courseId,
                dateInscription: new Date().toISOString(),
                progression: 0,
            });

            setEnrolledCourseIds([...enrolledCourseIds, courseId]);
            setMessage({ type: 'success', text: 'Successfully enrolled in course!' });

            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        } catch (error) {
            console.error('Error enrolling:', error);
            setMessage({ type: 'error', text: 'Failed to enroll in course' });
        } finally {
            setEnrolling(null);
        }
    };

    const filteredCourses = courses.filter(course =>
        course.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            <div className="dashboard-header fade-in">
                <h1>Browse Courses 📚</h1>
                <p className="text-muted">Discover and enroll in new courses</p>
            </div>

            {message.text && (
                <div className={`alert alert-${message.type} fade-in`}>
                    {message.text}
                </div>
            )}

            <div className="search-section fade-in">
                <input
                    type="text"
                    className="form-input"
                    placeholder="Search courses..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="courses-grid fade-in">
                {filteredCourses.map((course) => {
                    const isEnrolled = enrolledCourseIds.includes(course.id);
                    const isEnrolling = enrolling === course.id;

                    return (
                        <div key={course.id} className="course-card">
                            <div className="course-header">
                                <h3>{course.titre}</h3>
                                <span className="course-duration">{course.duree}h</span>
                            </div>

                            <p className="course-description">{course.description}</p>

                            {course.videoUrl && (
                                <div className="course-video">
                                    <span className="video-badge">📹 Video included</span>
                                </div>
                            )}

                            <div className="course-footer">
                                {isEnrolled ? (
                                    <button className="btn btn-outline btn-sm" disabled>
                                        ✓ Enrolled
                                    </button>
                                ) : (
                                    <button
                                        className="btn btn-primary btn-sm"
                                        onClick={() => handleEnroll(course.id)}
                                        disabled={isEnrolling}
                                    >
                                        {isEnrolling ? 'Enrolling...' : 'Enroll Now'}
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {filteredCourses.length === 0 && (
                <div className="empty-state">
                    <p>No courses found matching your search.</p>
                </div>
            )}
        </div>
    );
};

export default CourseBrowser;
